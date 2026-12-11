import 'dotenv/config';
import express, { type NextFunction, type Request, type Response } from 'express';
import fs from 'node:fs';
import path from 'node:path';
import {
  createSessionToken,
  getEnvAdminPasscode,
  inspectValueForThreats,
  isTrustedSameOrigin,
  resolveConfinedFilePath,
  SecurityStore,
  SlidingWindowRateLimiter,
  validateServerQuotePayload,
  validateUploadMetadata,
  validateVideoConfigInput,
  validateVideoUploadBuffer,
  verifySessionToken,
  type QuoteStatus,
} from './server/security';

const PORT = Number(process.env.PORT || 3000);
const DATA_DIR = path.resolve(process.cwd(), 'data');
const PUBLIC_DIR = path.resolve(process.cwd(), 'public');
const DIST_DIR = path.resolve(process.cwd(), 'dist');

function getClientIp(req: Request): string {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.trim()) {
    return forwarded.split(',')[0].trim();
  }
  return req.ip || req.socket.remoteAddress || 'unknown';
}

function getBearerToken(req: Request): string | null {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) {
    return null;
  }
  return header.slice('Bearer '.length).trim();
}

export function createApp(options?: { dataDir?: string }) {
  const store = new SecurityStore(options?.dataDir ?? DATA_DIR);
  const apiRateLimiter = new SlidingWindowRateLimiter(60, 60 * 1000);
  const authRateLimiter = new SlidingWindowRateLimiter(8, 5 * 60 * 1000);
  const revokedJtis = new Set<string>();
  const failedAuthCounter = new Map<string, number>();

  const app = express();
  app.disable('x-powered-by');
  app.set('trust proxy', 1);

  // Security headers middleware
  app.use((req: Request, res: Response, next: NextFunction) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
    res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
    const isProdEnv = process.env.NODE_ENV === 'production';
    res.setHeader(
      'Content-Security-Policy',
      [
        "default-src 'self'",
        "script-src 'self' 'unsafe-inline' 'unsafe-eval'",
        "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
        "font-src 'self' https://fonts.gstatic.com data:",
        "img-src 'self' https://assets.mixkit.co data: blob:",
        "media-src 'self' https: blob:",
        isProdEnv ? "connect-src 'self'" : "connect-src 'self' ws://localhost:* ws://127.0.0.1:*",
        "object-src 'none'",
        "base-uri 'self'",
        'frame-ancestors *',
      ].join('; ')
    );
    if (req.secure || req.headers['x-forwarded-proto'] === 'https') {
      res.setHeader('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
    }
    next();
  });

  app.use('/api', express.json({ limit: '100kb' }));

  // Origin check, IP blocklist, rate limiting & threat detection for /api/*
  app.use('/api', (req: Request, res: Response, next: NextFunction) => {
    res.setHeader('Cache-Control', 'no-store');
    const ip = getClientIp(req);

    // Block untrusted cross-origin mutations
    if (['POST', 'PUT', 'PATCH', 'DELETE'].includes(req.method)) {
      const origin = typeof req.headers.origin === 'string' ? req.headers.origin : undefined;
      const host = typeof req.headers.host === 'string' ? req.headers.host : undefined;
      const xHost =
        typeof req.headers['x-forwarded-host'] === 'string'
          ? req.headers['x-forwarded-host']
          : undefined;
      if (!isTrustedSameOrigin(origin, host, xHost)) {
        store.logSecurityEvent({
          ip,
          method: req.method,
          path: req.originalUrl,
          eventType: 'UNTRUSTED_ORIGIN',
          severity: 'high',
          action: 'blocked',
          details: `Origin rejected: ${origin ?? 'unknown'}`,
        });
        res.status(403).json({ error: 'مصدر الطلب غير مصرح به.' });
        return;
      }
    }

    const blocked = store.isIpBlocked(ip);
    if (blocked && !req.path.startsWith('/admin/unblock')) {
      res.status(429).json({
        error: 'تم تقييد الوصول مؤقتاً لحماية النظام بسبب نشاط غير معتاد.',
      });
      return;
    }

    const rate = apiRateLimiter.consume(ip);
    if (!rate.allowed) {
      store.blockIp(ip, 'RATE_LIMIT_EXCEEDED', 5 * 60 * 1000);
      store.logSecurityEvent({
        ip,
        method: req.method,
        path: req.originalUrl,
        eventType: 'RATE_LIMIT_EXCEEDED',
        severity: 'medium',
        action: 'blocked',
        details: 'تجاوز الحد المسموح للطلبات في الدقيقة',
      });
      res.status(429).json({ error: 'تم تجاوز حد الطلبات المسموح به. حاول لاحقاً.' });
      return;
    }

    // Passive attack payload detection (allow upload validator endpoint to inspect test strings cleanly)
    if (req.path !== '/admin/validate-upload') {
      const threat = inspectValueForThreats({ query: req.query, body: req.body });
      if (threat.detected) {
        store.blockIp(ip, threat.reason, 10 * 60 * 1000);
        store.logSecurityEvent({
          ip,
          method: req.method,
          path: req.originalUrl,
          eventType: threat.reason,
          severity: threat.severity,
          action: 'blocked',
          details: 'تم رصد وحظر محاولة حقن أو تلاعب في المدخلات',
        });
        res.status(400).json({ error: 'تم رفض الطلب لاحتوائه على مدخلات غير آمنة.' });
        return;
      }
    }

    next();
  });

  function requireAdminAuth(req: Request, res: Response, next: NextFunction) {
    const token = getBearerToken(req);
    const verified = verifySessionToken(token, revokedJtis);
    if (!verified) {
      const ip = getClientIp(req);
      store.logSecurityEvent({
        ip,
        method: req.method,
        path: req.originalUrl,
        eventType: 'UNAUTHORIZED_ADMIN_ACCESS',
        severity: 'medium',
        action: 'blocked',
        details: 'محاولة وصول لمسار الإدارة بدون تصريح سارٍ',
      });
      res.status(401).json({ error: 'يلزم تسجيل الدخول كمسؤول للوصول إلى هذا المسار.' });
      return;
    }
    next();
  }

  function sendPublicOrDistFile(res: Response, fileName: string, contentType: string) {
    const publicCandidate = resolveConfinedFilePath(PUBLIC_DIR, fileName);
    if (fs.existsSync(publicCandidate)) {
      res.type(contentType).sendFile(publicCandidate);
      return;
    }
    const distCandidate = resolveConfinedFilePath(DIST_DIR, fileName);
    if (fs.existsSync(distCandidate)) {
      res.type(contentType).sendFile(distCandidate);
      return;
    }
    res.status(404).end();
  }

  app.get('/robots.txt', (_req: Request, res: Response) => {
    sendPublicOrDistFile(res, 'robots.txt', 'text/plain; charset=utf-8');
  });

  app.get('/sitemap.xml', (_req: Request, res: Response) => {
    sendPublicOrDistFile(res, 'sitemap.xml', 'application/xml; charset=utf-8');
  });

  app.get('/favicon.svg', (_req: Request, res: Response) => {
    sendPublicOrDistFile(res, 'favicon.svg', 'image/svg+xml; charset=utf-8');
  });

  app.get('/index.html', (_req: Request, res: Response) => {
    res.redirect(301, '/');
  });

  app.get('/api/health', (_req: Request, res: Response) => {
    res.json({ ok: true, service: 'mahmoud-shaban-signage' });
  });

  app.get('/api/videos/config', (_req: Request, res: Response) => {
    res.json({ ok: true, videos: store.getHomepageVideos() });
  });

  app.post('/api/quotes', (req: Request, res: Response) => {
    const validation = validateServerQuotePayload(req.body);
    if (!validation.ok || !validation.sanitized) {
      res.status(400).json({ error: validation.error });
      return;
    }

    const quote = store.addQuote(validation.sanitized);
    store.logSecurityEvent({
      ip: getClientIp(req),
      method: req.method,
      path: req.originalUrl,
      eventType: 'QUOTE_SUBMITTED',
      severity: 'low',
      action: 'allowed',
      details: `طلب معاينة جديد للخدمة: ${quote.service}`,
    });
    res.status(201).json({ ok: true, quote });
  });

  app.get('/api/admin/status', (_req: Request, res: Response) => {
    res.json({
      configured: store.hasAdminCredential(),
      needsSetup: store.needsInitialSetup(),
      envManaged: Boolean(getEnvAdminPasscode()),
    });
  });

  app.post('/api/admin/setup', (req: Request, res: Response) => {
    const ip = getClientIp(req);
    if (!store.needsInitialSetup()) {
      res.status(409).json({ error: 'تم إعداد كلمة مرور الإدارة مسبقاً.' });
      return;
    }
    const password = typeof req.body?.password === 'string' ? req.body.password.trim() : '';
    if (password.length < 8 || password.length > 128) {
      res.status(400).json({ error: 'يجب أن تتكون كلمة المرور من 8 أحرف على الأقل.' });
      return;
    }
    const claimed = store.claimInitialAdmin(password);
    if (!claimed) {
      res.status(409).json({ error: 'تعذر إتمام الإعداد لأن المسؤول مفعّل بالفعل.' });
      return;
    }
    const token = createSessionToken(3600);
    store.logSecurityEvent({
      ip,
      method: req.method,
      path: req.originalUrl,
      eventType: 'ADMIN_INITIAL_SETUP',
      severity: 'low',
      action: 'allowed',
      details: 'تم إعداد حساب المسؤول الأول بنجاح',
    });
    res.status(201).json({ ok: true, token });
  });

  app.post('/api/admin/login', (req: Request, res: Response) => {
    const ip = getClientIp(req);
    const rate = authRateLimiter.consume(ip);
    if (!rate.allowed) {
      store.blockIp(ip, 'BRUTE_FORCE_LOGIN', 15 * 60 * 1000);
      store.logSecurityEvent({
        ip,
        method: req.method,
        path: req.originalUrl,
        eventType: 'BRUTE_FORCE_LOGIN',
        severity: 'high',
        action: 'blocked',
        details: 'محاولات تسجيل دخول متكررة فاشلة',
      });
      res.status(429).json({ error: 'تم إيقاف محاولات الدخول مؤقتاً. حاول بعد 15 دقيقة.' });
      return;
    }

    if (store.needsInitialSetup()) {
      res.status(409).json({ error: 'يرجى إعداد كلمة مرور الإدارة أولاً.' });
      return;
    }

    const password = typeof req.body?.password === 'string' ? req.body.password : '';
    if (!store.verifyAdminPassword(password)) {
      const count = (failedAuthCounter.get(ip) ?? 0) + 1;
      failedAuthCounter.set(ip, count);
      if (count >= 5) {
        store.blockIp(ip, 'INVALID_ADMIN_CREDENTIALS', 15 * 60 * 1000);
      }
      store.logSecurityEvent({
        ip,
        method: req.method,
        path: req.originalUrl,
        eventType: 'FAILED_ADMIN_LOGIN',
        severity: 'medium',
        action: count >= 5 ? 'blocked' : 'logged',
        details: `محاولة دخول بكلمة مرور غير صحيحة (${count})`,
      });
      res.status(401).json({ error: 'كلمة المرور غير صحيحة.' });
      return;
    }

    failedAuthCounter.delete(ip);
    const token = createSessionToken(3600);
    store.logSecurityEvent({
      ip,
      method: req.method,
      path: req.originalUrl,
      eventType: 'ADMIN_LOGIN_SUCCESS',
      severity: 'low',
      action: 'allowed',
      details: 'تم تسجيل دخول المسؤول بنجاح',
    });
    res.json({ ok: true, token });
  });

  app.post('/api/admin/logout', requireAdminAuth, (req: Request, res: Response) => {
    const token = getBearerToken(req);
    const verified = verifySessionToken(token, revokedJtis);
    if (verified) {
      revokedJtis.add(verified.jti);
    }
    res.json({ ok: true });
  });

  app.get('/api/admin/overview', requireAdminAuth, (_req: Request, res: Response) => {
    res.json(store.getOverview());
  });

  app.patch('/api/admin/quotes/:id', requireAdminAuth, (req: Request, res: Response) => {
    const rawId = req.params.id;
    const id = typeof rawId === 'string' ? rawId : '';
    const status = req.body?.status;
    const allowedStatuses: QuoteStatus[] = ['جديد', 'تمت المعاينة', 'مكتمل'];
    if (!allowedStatuses.includes(status)) {
      res.status(400).json({ error: 'حالة الطلب غير صالحة.' });
      return;
    }
    const updated = store.updateQuoteStatus(id, status);
    if (!updated) {
      res.status(404).json({ error: 'لم يتم العثور على الطلب.' });
      return;
    }
    res.json({ ok: true, quote: updated });
  });

  app.post('/api/admin/unblock', requireAdminAuth, (req: Request, res: Response) => {
    const targetIp = typeof req.body?.ip === 'string' ? req.body.ip.trim() : '';
    if (!targetIp) {
      res.status(400).json({ error: 'عنوان IP مطلوب.' });
      return;
    }
    const unblocked = store.unblockIp(targetIp);
    if (unblocked) {
      store.logSecurityEvent({
        ip: getClientIp(req),
        method: req.method,
        path: req.originalUrl,
        eventType: 'IP_UNBLOCKED',
        severity: 'low',
        action: 'allowed',
        details: `تم فك الحظر عن العنوان: ${targetIp}`,
      });
    }
    res.json({ ok: true, unblocked });
  });

  app.post('/api/admin/validate-upload', requireAdminAuth, (req: Request, res: Response) => {
    const fileName = typeof req.body?.fileName === 'string' ? req.body.fileName : '';
    const mimeType = typeof req.body?.mimeType === 'string' ? req.body.mimeType : '';
    const sizeBytes = Number(req.body?.sizeBytes ?? 0);
    const headerHex = typeof req.body?.headerHex === 'string' ? req.body.headerHex : undefined;
    const result = validateUploadMetadata({ fileName, mimeType, sizeBytes, headerHex });
    store.logSecurityEvent({
      ip: getClientIp(req),
      method: req.method,
      path: req.originalUrl,
      eventType: result.allowed ? 'UPLOAD_CHECK_PASSED' : 'UPLOAD_CHECK_BLOCKED',
      severity: result.allowed ? 'low' : 'medium',
      action: result.allowed ? 'allowed' : 'blocked',
      details: `${fileName}: ${result.reason}`,
    });
    res.status(result.allowed ? 200 : 400).json(result);
  });

  app.get('/api/admin/backup', requireAdminAuth, (_req: Request, res: Response) => {
    const backup = store.exportBackup();
    res.setHeader('Content-Disposition', 'attachment; filename="mahmoud-shaban-backup.json"');
    res.json(backup);
  });

  app.post('/api/admin/restore', requireAdminAuth, (req: Request, res: Response) => {
    const result = store.restoreBackup(req.body);
    if (!result.ok) {
      res.status(400).json({ error: result.error });
      return;
    }
    store.logSecurityEvent({
      ip: getClientIp(req),
      method: req.method,
      path: req.originalUrl,
      eventType: 'BACKUP_RESTORED',
      severity: 'low',
      action: 'allowed',
      details: `تم استعادة ${result.restoredQuotes ?? 0} طلب من النسخة الاحتياطية`,
    });
    res.json(result);
  });

  app.put('/api/admin/videos', requireAdminAuth, (req: Request, res: Response) => {
    if (req.body?.reset === true) {
      const reset = store.resetHomepageVideos();
      store.logSecurityEvent({
        ip: getClientIp(req),
        method: req.method,
        path: req.originalUrl,
        eventType: 'HOMEPAGE_VIDEOS_RESET',
        severity: 'low',
        action: 'allowed',
        details: 'تمت استعادة فيديوهات الصفحة الرئيسية الافتراضية',
      });
      res.json({ ok: true, videos: reset });
      return;
    }

    const validation = validateVideoConfigInput(req.body);
    if (!validation.ok || !validation.config) {
      res.status(400).json({ error: validation.error });
      return;
    }

    const updated = store.updateHomepageVideos(validation.config);
    store.logSecurityEvent({
      ip: getClientIp(req),
      method: req.method,
      path: req.originalUrl,
      eventType: 'HOMEPAGE_VIDEOS_UPDATED',
      severity: 'low',
      action: 'allowed',
      details: 'تم تحديث فيديوهات الصفحة الرئيسية بواسطة المالك',
    });
    res.json({ ok: true, videos: updated });
  });

  app.post(
    '/api/admin/videos/upload',
    requireAdminAuth,
    express.raw({
      type: ['video/mp4', 'video/webm', 'application/octet-stream'],
      limit: '26mb',
    }),
    (req: Request, res: Response) => {
      const rawFileNameHeader = req.headers['x-file-name'];
      const rawFileName =
        typeof rawFileNameHeader === 'string'
          ? decodeURIComponent(rawFileNameHeader)
          : 'uploaded-video.mp4';
      const contentType =
        typeof req.headers['content-type'] === 'string' ? req.headers['content-type'] : '';
      const buffer = Buffer.isBuffer(req.body) ? req.body : Buffer.alloc(0);

      const check = validateVideoUploadBuffer(rawFileName, contentType, buffer);
      if (!check.allowed || !check.safeName) {
        store.logSecurityEvent({
          ip: getClientIp(req),
          method: req.method,
          path: req.originalUrl,
          eventType: 'VIDEO_UPLOAD_REJECTED',
          severity: 'medium',
          action: 'blocked',
          details: `${rawFileName}: ${check.reason}`,
        });
        res.status(400).json({ error: check.reason });
        return;
      }

      const uploadDir = path.resolve(PUBLIC_DIR, 'uploads', 'videos');
      if (!fs.existsSync(uploadDir)) {
        fs.mkdirSync(uploadDir, { recursive: true });
      }
      const targetPath = resolveConfinedFilePath(uploadDir, check.safeName);
      fs.writeFileSync(targetPath, buffer);

      const videoUrl = `/uploads/videos/${check.safeName}`;
      store.logSecurityEvent({
        ip: getClientIp(req),
        method: req.method,
        path: req.originalUrl,
        eventType: 'VIDEO_UPLOADED',
        severity: 'low',
        action: 'allowed',
        details: `تم رفع فيديو جديد بنجاح: ${check.safeName}`,
      });
      res.status(201).json({ ok: true, videoUrl, fileName: check.safeName });
    }
  );

  app.use('/api', (_req: Request, res: Response) => {
    res.status(404).json({ error: 'المسار المطلوب غير موجود.' });
  });

  return app;
}

async function startServer() {
  const app = createApp();
  const isProd = process.env.NODE_ENV === 'production';

  const uploadedVideosDir = path.resolve(PUBLIC_DIR, 'uploads', 'videos');
  app.use(
    '/uploads/videos',
    express.static(uploadedVideosDir, {
      setHeaders: (res) => {
        res.setHeader('X-Content-Type-Options', 'nosniff');
      },
    })
  );

  if (!isProd) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    app.use(express.static(DIST_DIR));
    app.get('*', (req: Request, res: Response) => {
      if (/\.(?:ico|png|jpe?g|webp|gif|svg|mp4|webm|woff2?|ttf|css|js|map|xml|txt|json)$/i.test(req.path)) {
        res.status(404).end();
        return;
      }
      res.sendFile(resolveConfinedFilePath(DIST_DIR, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server listening on http://localhost:${PORT}`);
  });
}

if (process.env.VITEST !== 'true' && process.env.NODE_TEST_ONLY !== 'true') {
  startServer().catch((err) => {
    console.error('Failed to start server:', err);
    process.exit(1);
  });
}
