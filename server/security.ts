import crypto from 'node:crypto';
import fs from 'node:fs';
import path from 'node:path';

export type SecuritySeverity = 'low' | 'medium' | 'high';
export type QuoteStatus = 'جديد' | 'تمت المعاينة' | 'مكتمل';

export interface StoredQuote {
  id: string;
  name: string;
  phone: string;
  service: string;
  dimensions: string;
  notes: string;
  status: QuoteStatus;
  createdAt: string;
}

export interface SecurityEvent {
  id: string;
  timestamp: string;
  ip: string;
  method: string;
  path: string;
  eventType: string;
  severity: SecuritySeverity;
  action: 'blocked' | 'logged' | 'allowed';
  details: string;
}

export interface BlockedIpRecord {
  ip: string;
  reason: string;
  blockedAt: string;
  expiresAt: string;
}

export interface HomepageVideoStage {
  id: string;
  label: string;
  title: string;
  videoUrl: string;
  posterUrl: string;
}

export interface HomepageVideosConfig {
  heroVideoUrl: string;
  heroPosterUrl: string;
  heroTitle: string;
  manufacturingVideoUrl: string;
  manufacturingPosterUrl: string;
  manufacturingTitle: string;
  manufacturingStages: HomepageVideoStage[];
  updatedAt: string;
}

export const DEFAULT_HOMEPAGE_VIDEOS: HomepageVideosConfig = {
  heroVideoUrl: 'https://assets.mixkit.co/videos/4246/4246-720.mp4',
  heroPosterUrl: '/assets/aistudio/00_homepage_hero.jpg',
  heroTitle: 'عرض سينمائي للواجهات المضيئة والحروف البارزة 3D',
  manufacturingVideoUrl: 'https://assets.mixkit.co/videos/24081/24081-720.mp4',
  manufacturingPosterUrl: '/assets/library/LED-Modules/led_modules_sheet_metal_workshop.jpg',
  manufacturingTitle: 'رحلة التصنيع الهندسي من قص الليزر حتى التركيب النهائي',
  manufacturingStages: [
    {
      id: 'laser-cutting',
      label: 'قص الليزر',
      title: 'قص وتقطيع المعادن والاستانلس بالليزر بدقة هندسية',
      videoUrl: 'https://assets.mixkit.co/videos/24081/24081-720.mp4',
      posterUrl: '/assets/library/Stainless-Steel-Letters/side_halo_kaiser_metal.jpg',
    },
    {
      id: 'acrylic-forming',
      label: 'تشكيل الأكريليك',
      title: 'تشكيل وتفريغ مجسمات الأكريليك الثلاثية الأبعاد CNC',
      videoUrl: 'https://assets.mixkit.co/videos/22011/22011-720.mp4',
      posterUrl: '/assets/library/Acrylic-Letters/acrylic_luxuria_3d.jpg',
    },
    {
      id: 'led-wiring',
      label: 'تركيب الليد والكهرباء',
      title: 'لحام الحروف وتوزيع وحدات الليد والمحولات الكهربائية',
      videoUrl: 'https://assets.mixkit.co/videos/15031/15031-720.mp4',
      posterUrl: '/assets/library/LED-Modules/led_modules_sheet_metal_workshop.jpg',
    },
    {
      id: 'final-install',
      label: 'التركيب النهائي',
      title: 'تثبيت الواجهات وتركيب اليفط النهائية على المحلات',
      videoUrl: 'https://assets.mixkit.co/videos/47293/47293-720.mp4',
      posterUrl: '/assets/library/Shop-Facades/hero_luxury_facade.jpg',
    },
  ],
  updatedAt: '2026-12-09T00:00:00.000Z',
};

export interface AppStoreData {
  adminHash: string | null;
  quotes: StoredQuote[];
  securityEvents: SecurityEvent[];
  blockedIps: Record<string, BlockedIpRecord>;
  homepageVideos: HomepageVideosConfig;
}

const DEFAULT_ALLOWED_ORIGINS = new Set<string>();
const IN_MEMORY_FALLBACK_SIGNING_KEY = crypto.randomBytes(32);

export function getSessionSigningKey(): Buffer {
  const configured = process.env.SESSION_SECRET?.trim();
  if (configured && configured.length >= 16) {
    return crypto.createHash('sha256').update(configured).digest();
  }
  return IN_MEMORY_FALLBACK_SIGNING_KEY;
}

export function getEnvAdminPasscode(): string {
  return process.env.ADMIN_PASSCODE?.trim() ?? '';
}

export function hashPassword(password: string, existingSalt?: string): string {
  const salt = existingSalt ?? crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return `scrypt:${salt}:${derived}`;
}

export function verifyPasswordHash(password: string, storedHash: string): boolean {
  const parts = storedHash.split(':');
  if (parts.length !== 3 || parts[0] !== 'scrypt') {
    return false;
  }
  const [, salt, expectedHex] = parts;
  const derivedHex = crypto.scryptSync(password, salt, 64).toString('hex');
  const expectedBuf = Buffer.from(expectedHex, 'hex');
  const derivedBuf = Buffer.from(derivedHex, 'hex');
  if (expectedBuf.length !== derivedBuf.length) {
    return false;
  }
  return crypto.timingSafeEqual(expectedBuf, derivedBuf);
}

export function verifyTimingSafeString(input: string, expected: string): boolean {
  const a = crypto.createHash('sha256').update(input).digest();
  const b = crypto.createHash('sha256').update(expected).digest();
  return crypto.timingSafeEqual(a, b);
}

export interface SessionTokenPayload {
  sub: 'admin';
  jti: string;
  iat: number;
  exp: number;
}

export function createSessionToken(ttlSeconds = 3600): string {
  const now = Math.floor(Date.now() / 1000);
  const payload: SessionTokenPayload = {
    sub: 'admin',
    jti: crypto.randomUUID(),
    iat: now,
    exp: now + ttlSeconds,
  };
  const encoded = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const sig = crypto
    .createHmac('sha256', getSessionSigningKey())
    .update(encoded)
    .digest('base64url');
  return `${encoded}.${sig}`;
}

export function verifySessionToken(
  token: string | undefined | null,
  revokedJtis: Set<string>
): SessionTokenPayload | null {
  if (!token || typeof token !== 'string') {
    return null;
  }
  const parts = token.split('.');
  if (parts.length !== 2) {
    return null;
  }
  const [encoded, sig] = parts;
  const expectedSig = crypto
    .createHmac('sha256', getSessionSigningKey())
    .update(encoded)
    .digest('base64url');
  const sigBuf = Buffer.from(sig, 'utf8');
  const expBuf = Buffer.from(expectedSig, 'utf8');
  if (sigBuf.length !== expBuf.length || !crypto.timingSafeEqual(sigBuf, expBuf)) {
    return null;
  }
  try {
    const parsed = JSON.parse(Buffer.from(encoded, 'base64url').toString('utf8')) as SessionTokenPayload;
    const now = Math.floor(Date.now() / 1000);
    if (
      parsed.sub !== 'admin' ||
      typeof parsed.jti !== 'string' ||
      typeof parsed.exp !== 'number' ||
      parsed.exp <= now ||
      revokedJtis.has(parsed.jti)
    ) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export interface ThreatDetectionResult {
  detected: boolean;
  reason: string;
  severity: SecuritySeverity;
}

const THREAT_PATTERNS: Array<{ name: string; regex: RegExp; severity: SecuritySeverity }> = [
  {
    name: 'XSS_PAYLOAD',
    regex: /<\s*script\b|on(?:error|load|click|mouseover)\s*=|javascript\s*:/i,
    severity: 'high',
  },
  {
    name: 'SQL_INJECTION',
    regex: /(?:'\s*or\s*['"]?\d+['"]?\s*=\s*['"]?\d+|union\s+select|;\s*drop\s+table|--\s*$)/i,
    severity: 'high',
  },
  {
    name: 'PATH_TRAVERSAL',
    regex: /\.\.[/\\]|%2e%2e(?:%2f|%5c)/i,
    severity: 'high',
  },
  {
    name: 'PROTOTYPE_OR_OPERATOR_KEY',
    regex: /__proto__|constructor\.prototype|\$(?:gt|gte|lt|lte|ne|in|regex|where)/i,
    severity: 'high',
  },
];

export function inspectValueForThreats(value: unknown, depth = 0): ThreatDetectionResult {
  if (depth > 4) {
    return { detected: true, reason: 'EXCESSIVE_NESTING', severity: 'medium' };
  }
  if (typeof value === 'string') {
    for (const rule of THREAT_PATTERNS) {
      if (rule.regex.test(value)) {
        return { detected: true, reason: rule.name, severity: rule.severity };
      }
    }
    return { detected: false, reason: '', severity: 'low' };
  }
  if (Array.isArray(value)) {
    for (const item of value) {
      const res = inspectValueForThreats(item, depth + 1);
      if (res.detected) {
        return res;
      }
    }
    return { detected: false, reason: '', severity: 'low' };
  }
  if (value && typeof value === 'object') {
    for (const [k, v] of Object.entries(value as Record<string, unknown>)) {
      if (k.startsWith('$') || k === '__proto__' || k === 'constructor' || k === 'prototype') {
        return { detected: true, reason: 'NOSQL_OR_PROTO_KEY', severity: 'high' };
      }
      const res = inspectValueForThreats(v, depth + 1);
      if (res.detected) {
        return res;
      }
    }
  }
  return { detected: false, reason: '', severity: 'low' };
}

export interface QuoteInputValidationResult {
  ok: boolean;
  error?: string;
  sanitized?: {
    name: string;
    phone: string;
    service: string;
    dimensions: string;
    notes: string;
  };
}

export function validateServerQuotePayload(body: unknown): QuoteInputValidationResult {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return { ok: false, error: 'صيغة الطلب غير صالحة.' };
  }
  const obj = body as Record<string, unknown>;
  if (
    typeof obj.name !== 'string' ||
    typeof obj.phone !== 'string' ||
    typeof obj.service !== 'string' ||
    (obj.dimensions !== undefined && typeof obj.dimensions !== 'string') ||
    (obj.notes !== undefined && typeof obj.notes !== 'string')
  ) {
    return { ok: false, error: 'أنواع الحقول المدخلة غير صالحة.' };
  }

  const name = obj.name.trim();
  const phone = obj.phone.trim();
  const service = obj.service.trim();
  const dimensions = (obj.dimensions ?? '').trim();
  const notes = (obj.notes ?? '').trim();

  if (name.length < 2 || name.length > 100) {
    return { ok: false, error: 'الاسم مطلوب ويجب أن يكون بين حرفين و100 حرف.' };
  }
  const digits = phone.replace(/\D/g, '');
  if (digits.length < 10 || digits.length > 15) {
    return { ok: false, error: 'رقم الهاتف غير صالح (يجب أن يتكون من 10 إلى 15 رقماً).' };
  }
  if (service.length < 2 || service.length > 120) {
    return { ok: false, error: 'يرجى تحديد الخدمة المطلوبة.' };
  }
  if (dimensions.length > 160 || notes.length > 600) {
    return { ok: false, error: 'طول النص يتجاوز الحد المسموح به.' };
  }

  return {
    ok: true,
    sanitized: { name, phone, service, dimensions, notes },
  };
}

export interface UploadValidationInput {
  fileName: string;
  mimeType: string;
  sizeBytes: number;
  headerHex?: string;
}

export interface UploadValidationResult {
  allowed: boolean;
  safeName?: string;
  reason: string;
}

const ALLOWED_EXTENSIONS = new Set(['.jpg', '.jpeg', '.png', '.webp', '.pdf']);
const ALLOWED_MIME_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'application/pdf',
]);
const MAX_UPLOAD_BYTES = 5 * 1024 * 1024; // 5 MB

export function validateUploadMetadata(input: UploadValidationInput): UploadValidationResult {
  if (typeof input.fileName !== 'string' || typeof input.mimeType !== 'string') {
    return { allowed: false, reason: 'بيانات الملف غير صالحة.' };
  }
  const rawName = input.fileName.trim();
  if (!rawName || rawName.length > 120) {
    return { allowed: false, reason: 'اسم الملف فارغ أو طويل جداً.' };
  }
  if (
    rawName.includes('..') ||
    rawName.includes('/') ||
    rawName.includes('\\') ||
    rawName.includes('\0')
  ) {
    return { allowed: false, reason: 'تم حظر المسار لاحتوائه على محاولة اختراق مسارات (Path Traversal).' };
  }

  const ext = path.extname(rawName).toLowerCase();
  if (!ALLOWED_EXTENSIONS.has(ext)) {
    return {
      allowed: false,
      reason: `امتداد الملف (${ext || 'بدون امتداد'}) غير مسموح به. المسموح: JPG, PNG, WEBP, PDF.`,
    };
  }
  if (!ALLOWED_MIME_TYPES.has(input.mimeType.toLowerCase())) {
    return { allowed: false, reason: `نوع الملف (${input.mimeType}) غير معتمد.` };
  }
  if (
    typeof input.sizeBytes !== 'number' ||
    !Number.isFinite(input.sizeBytes) ||
    input.sizeBytes <= 0 ||
    input.sizeBytes > MAX_UPLOAD_BYTES
  ) {
    return { allowed: false, reason: 'حجم الملف يتجاوز الحد الأقصى (5 ميجابايت).' };
  }

  if (input.headerHex) {
    const cleanHex = input.headerHex.replace(/\s+/g, '').toUpperCase();
    const matchesMagic =
      (ext === '.jpg' || ext === '.jpeg') ? cleanHex.startsWith('FFD8FF') :
      ext === '.png' ? cleanHex.startsWith('89504E47') :
      ext === '.webp' ? cleanHex.startsWith('52494646') :
      ext === '.pdf' ? cleanHex.startsWith('25504446') :
      false;
    if (!matchesMagic) {
      return { allowed: false, reason: 'توقيع الملف الداخلي لا يطابق الامتداد المعلن.' };
    }
  }

  const safeBase = path
    .basename(rawName, ext)
    .replace(/[^a-zA-Z0-9\u0600-\u06FF_-]+/g, '_')
    .slice(0, 64);
  return {
    allowed: true,
    safeName: `${safeBase || 'file'}${ext}`,
    reason: 'تم التحقق من سلامة الملف بنجاح.',
  };
}

export function resolveConfinedFilePath(baseDir: string, targetName: string): string {
  const resolvedBase = path.resolve(baseDir);
  const resolvedTarget = path.resolve(resolvedBase, targetName);
  if (!resolvedTarget.startsWith(resolvedBase + path.sep)) {
    throw new Error('PATH_CONFINEMENT_VIOLATION');
  }
  return resolvedTarget;
}

const PRIVATE_OR_LOCAL_HOST_REGEX =
  /^(localhost|127\.|10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.|169\.254\.|0\.0\.0\.0|\[::1\])/i;

export function isSafeVideoAssetUrl(rawUrl: string): boolean {
  if (typeof rawUrl !== 'string') {
    return false;
  }
  const trimmed = rawUrl.trim();
  if (!trimmed || trimmed.length > 500 || /[\s<>"'`\0]/.test(trimmed)) {
    return false;
  }
  if (trimmed.startsWith('/uploads/videos/') || trimmed.startsWith('/assets/')) {
    return !trimmed.includes('..') && !trimmed.includes('\\');
  }
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:') {
      return false;
    }
    if (PRIVATE_OR_LOCAL_HOST_REGEX.test(parsed.hostname)) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

export function validateVideoConfigInput(body: unknown): {
  ok: boolean;
  error?: string;
  config?: Partial<HomepageVideosConfig>;
} {
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return { ok: false, error: 'بيانات إعدادات الفيديو غير صالحة.' };
  }
  const obj = body as Record<string, unknown>;
  const heroVideoUrl = typeof obj.heroVideoUrl === 'string' ? obj.heroVideoUrl.trim() : '';
  const heroTitle = typeof obj.heroTitle === 'string' ? obj.heroTitle.trim() : '';
  const manufacturingVideoUrl =
    typeof obj.manufacturingVideoUrl === 'string' ? obj.manufacturingVideoUrl.trim() : '';
  const manufacturingTitle =
    typeof obj.manufacturingTitle === 'string' ? obj.manufacturingTitle.trim() : '';

  if (!isSafeVideoAssetUrl(heroVideoUrl)) {
    return {
      ok: false,
      error: 'رابط الفيديو الرئيسي الأول غير صالح (يجب أن يكون رابط HTTPS موثوق أو ملفاً مرفوعاً محلياً).',
    };
  }
  if (!isSafeVideoAssetUrl(manufacturingVideoUrl)) {
    return {
      ok: false,
      error: 'رابط فيديو التصنيع الثاني غير صالح (يجب أن يكون رابط HTTPS موثوق أو ملفاً مرفوعاً محلياً).',
    };
  }
  if (heroTitle.length < 3 || heroTitle.length > 140 || manufacturingTitle.length < 3 || manufacturingTitle.length > 140) {
    return { ok: false, error: 'عنوان الفيديو يجب أن يكون بين 3 و140 حرفاً.' };
  }

  let manufacturingStages: HomepageVideoStage[] | undefined;
  if (Array.isArray(obj.manufacturingStages) && obj.manufacturingStages.length > 0) {
    const validatedStages: HomepageVideoStage[] = [];
    for (const rawStage of obj.manufacturingStages.slice(0, 6)) {
      if (!rawStage || typeof rawStage !== 'object' || Array.isArray(rawStage)) {
        return { ok: false, error: 'بيانات أحد مشاهد التصنيع غير صالحة.' };
      }
      const st = rawStage as Record<string, unknown>;
      const id = typeof st.id === 'string' ? st.id.trim().slice(0, 40) : '';
      const label = typeof st.label === 'string' ? st.label.trim().slice(0, 40) : '';
      const title = typeof st.title === 'string' ? st.title.trim().slice(0, 140) : '';
      const videoUrl = typeof st.videoUrl === 'string' ? st.videoUrl.trim() : '';
      const posterUrl = typeof st.posterUrl === 'string' ? st.posterUrl.trim() : '';
      if (!id || !label || !title || !isSafeVideoAssetUrl(videoUrl)) {
        return { ok: false, error: `رابط مشهد التصنيع (${label || id}) غير صالح.` };
      }
      validatedStages.push({
        id,
        label,
        title,
        videoUrl,
        posterUrl: isSafeVideoAssetUrl(posterUrl)
          ? posterUrl
          : DEFAULT_HOMEPAGE_VIDEOS.manufacturingPosterUrl,
      });
    }
    manufacturingStages = validatedStages;
  }

  return {
    ok: true,
    config: {
      heroVideoUrl,
      heroTitle,
      manufacturingVideoUrl,
      manufacturingTitle,
      ...(manufacturingStages ? { manufacturingStages } : {}),
    },
  };
}

const MAX_VIDEO_UPLOAD_BYTES = 25 * 1024 * 1024;
const ALLOWED_VIDEO_EXTENSIONS = new Set(['.mp4', '.webm']);

export function validateVideoUploadBuffer(
  fileName: string,
  mimeType: string,
  buffer: Buffer
): { allowed: boolean; safeName?: string; reason: string } {
  if (typeof fileName !== 'string' || !fileName.trim() || fileName.length > 120) {
    return { allowed: false, reason: 'اسم ملف الفيديو غير صالح.' };
  }
  const rawName = fileName.trim();
  if (
    rawName.includes('..') ||
    rawName.includes('/') ||
    rawName.includes('\\') ||
    rawName.includes('\0')
  ) {
    return { allowed: false, reason: 'تم حظر اسم الملف لعدم أمان المسار.' };
  }
  const ext = path.extname(rawName).toLowerCase();
  if (!ALLOWED_VIDEO_EXTENSIONS.has(ext)) {
    return { allowed: false, reason: 'صيغة الفيديو المسموحة فقط: MP4 أو WebM.' };
  }
  if (!Buffer.isBuffer(buffer) || buffer.length < 12 || buffer.length > MAX_VIDEO_UPLOAD_BYTES) {
    return { allowed: false, reason: 'حجم ملف الفيديو يجب أن يكون بين 12 بايت و25 ميجابايت.' };
  }

  const normalizedMime = mimeType.toLowerCase();
  if (
    normalizedMime &&
    !['video/mp4', 'video/webm', 'application/octet-stream'].includes(normalizedMime)
  ) {
    return { allowed: false, reason: `نوع الملف (${mimeType}) غير مدعوم للفيديو.` };
  }

  // Magic-byte validation: MP4 ('ftyp' at offset 4) or WebM (EBML 0x1A 0x45 0xDF 0xA3)
  const isMp4 = ext === '.mp4' && buffer.subarray(4, 8).toString('ascii') === 'ftyp';
  const isWebm =
    ext === '.webm' &&
    buffer[0] === 0x1a &&
    buffer[1] === 0x45 &&
    buffer[2] === 0xdf &&
    buffer[3] === 0xa3;

  if (!isMp4 && !isWebm) {
    return { allowed: false, reason: 'التوقيع الداخلي للملف لا يطابق صيغة فيديو MP4 أو WebM صالحة.' };
  }

  const safeBase = path
    .basename(rawName, ext)
    .replace(/[^a-zA-Z0-9_-]+/g, '_')
    .replace(/^_+|_+$/g, '')
    .slice(0, 48);
  const uniqueStamp = `${Date.now()}_${crypto.randomBytes(4).toString('hex')}`;
  return {
    allowed: true,
    safeName: `${safeBase || 'video'}_${uniqueStamp}${ext}`,
    reason: 'تم التحقق من سلامة ملف الفيديو.',
  };
}

export class SlidingWindowRateLimiter {
  private hits = new Map<string, number[]>();

  constructor(
    private readonly maxRequests: number,
    private readonly windowMs: number
  ) {}

  consume(key: string, nowMs = Date.now()): { allowed: boolean; remaining: number } {
    const cutoff = nowMs - this.windowMs;
    const recent = (this.hits.get(key) ?? []).filter((ts) => ts > cutoff);
    if (recent.length >= this.maxRequests) {
      this.hits.set(key, recent);
      return { allowed: false, remaining: 0 };
    }
    recent.push(nowMs);
    this.hits.set(key, recent);
    return { allowed: true, remaining: this.maxRequests - recent.length };
  }
}

export function isTrustedSameOrigin(
  originHeader: string | undefined,
  hostHeader: string | undefined,
  forwardedHostHeader: string | undefined
): boolean {
  if (!originHeader) {
    return true;
  }
  try {
    const parsedOrigin = new URL(originHeader);
    if (DEFAULT_ALLOWED_ORIGINS.has(parsedOrigin.origin)) {
      return true;
    }
    const envAppUrl = process.env.APP_URL?.trim();
    if (envAppUrl) {
      try {
        if (new URL(envAppUrl).origin === parsedOrigin.origin) {
          return true;
        }
      } catch {
        // Ignore invalid APP_URL
      }
    }
    const candidateHosts = [hostHeader, forwardedHostHeader]
      .filter((h): h is string => Boolean(h))
      .map((h) => h.split(',')[0].trim().toLowerCase());
    return candidateHosts.includes(parsedOrigin.host.toLowerCase());
  } catch {
    return false;
  }
}

export class SecurityStore {
  private readonly filePath: string;
  private data: AppStoreData;

  constructor(dataDir: string, fileName = 'app-store.json') {
    const resolvedDir = path.resolve(dataDir);
    if (!fs.existsSync(resolvedDir)) {
      fs.mkdirSync(resolvedDir, { recursive: true });
    }
    this.filePath = resolveConfinedFilePath(resolvedDir, fileName);
    this.data = this.load();
  }

  private load(): AppStoreData {
    const fallback: AppStoreData = {
      adminHash: null,
      quotes: [],
      securityEvents: [],
      blockedIps: {},
      homepageVideos: {
        ...DEFAULT_HOMEPAGE_VIDEOS,
        manufacturingStages: DEFAULT_HOMEPAGE_VIDEOS.manufacturingStages.map((s) => ({ ...s })),
      },
    };
    if (!fs.existsSync(this.filePath)) {
      return fallback;
    }
    try {
      const raw = JSON.parse(fs.readFileSync(this.filePath, 'utf8')) as Partial<AppStoreData>;
      const rawVideos = raw.homepageVideos;
      const homepageVideos: HomepageVideosConfig =
        rawVideos && typeof rawVideos === 'object'
          ? {
              heroVideoUrl: isSafeVideoAssetUrl(rawVideos.heroVideoUrl ?? '')
                ? rawVideos.heroVideoUrl!
                : DEFAULT_HOMEPAGE_VIDEOS.heroVideoUrl,
              heroPosterUrl:
                typeof rawVideos.heroPosterUrl === 'string' && rawVideos.heroPosterUrl
                  ? rawVideos.heroPosterUrl
                  : DEFAULT_HOMEPAGE_VIDEOS.heroPosterUrl,
              heroTitle:
                typeof rawVideos.heroTitle === 'string' && rawVideos.heroTitle.trim()
                  ? rawVideos.heroTitle
                  : DEFAULT_HOMEPAGE_VIDEOS.heroTitle,
              manufacturingVideoUrl: isSafeVideoAssetUrl(rawVideos.manufacturingVideoUrl ?? '')
                ? rawVideos.manufacturingVideoUrl!
                : DEFAULT_HOMEPAGE_VIDEOS.manufacturingVideoUrl,
              manufacturingPosterUrl:
                typeof rawVideos.manufacturingPosterUrl === 'string' && rawVideos.manufacturingPosterUrl
                  ? rawVideos.manufacturingPosterUrl
                  : DEFAULT_HOMEPAGE_VIDEOS.manufacturingPosterUrl,
              manufacturingTitle:
                typeof rawVideos.manufacturingTitle === 'string' && rawVideos.manufacturingTitle.trim()
                  ? rawVideos.manufacturingTitle
                  : DEFAULT_HOMEPAGE_VIDEOS.manufacturingTitle,
              manufacturingStages:
                Array.isArray(rawVideos.manufacturingStages) && rawVideos.manufacturingStages.length > 0
                  ? rawVideos.manufacturingStages
                  : DEFAULT_HOMEPAGE_VIDEOS.manufacturingStages.map((s) => ({ ...s })),
              updatedAt:
                typeof rawVideos.updatedAt === 'string'
                  ? rawVideos.updatedAt
                  : DEFAULT_HOMEPAGE_VIDEOS.updatedAt,
            }
          : fallback.homepageVideos;

      return {
        adminHash: typeof raw.adminHash === 'string' ? raw.adminHash : null,
        quotes: Array.isArray(raw.quotes) ? raw.quotes : [],
        securityEvents: Array.isArray(raw.securityEvents) ? raw.securityEvents : [],
        blockedIps:
          raw.blockedIps && typeof raw.blockedIps === 'object' && !Array.isArray(raw.blockedIps)
            ? raw.blockedIps
            : {},
        homepageVideos,
      };
    } catch {
      return fallback;
    }
  }

  private save(): void {
    fs.writeFileSync(this.filePath, JSON.stringify(this.data, null, 2), 'utf8');
  }

  hasAdminCredential(): boolean {
    return Boolean(getEnvAdminPasscode() || this.data.adminHash);
  }

  needsInitialSetup(): boolean {
    return !this.hasAdminCredential();
  }

  claimInitialAdmin(password: string): boolean {
    if (this.hasAdminCredential()) {
      return false;
    }
    this.data.adminHash = hashPassword(password);
    this.save();
    return true;
  }

  verifyAdminPassword(password: string): boolean {
    const envPass = getEnvAdminPasscode();
    if (envPass) {
      return verifyTimingSafeString(password, envPass);
    }
    if (this.data.adminHash) {
      return verifyPasswordHash(password, this.data.adminHash);
    }
    return false;
  }

  addQuote(input: {
    name: string;
    phone: string;
    service: string;
    dimensions: string;
    notes: string;
  }): StoredQuote {
    const quote: StoredQuote = {
      id: crypto.randomUUID(),
      ...input,
      status: 'جديد',
      createdAt: new Date().toISOString(),
    };
    this.data.quotes.unshift(quote);
    if (this.data.quotes.length > 200) {
      this.data.quotes.length = 200;
    }
    this.save();
    return quote;
  }

  updateQuoteStatus(id: string, status: QuoteStatus): StoredQuote | null {
    const found = this.data.quotes.find((q) => q.id === id);
    if (!found) {
      return null;
    }
    found.status = status;
    this.save();
    return found;
  }

  logSecurityEvent(event: Omit<SecurityEvent, 'id' | 'timestamp'>): SecurityEvent {
    const entry: SecurityEvent = {
      id: crypto.randomUUID(),
      timestamp: new Date().toISOString(),
      ...event,
    };
    this.data.securityEvents.unshift(entry);
    if (this.data.securityEvents.length > 300) {
      this.data.securityEvents.length = 300;
    }
    this.save();
    return entry;
  }

  isIpBlocked(ip: string, nowMs = Date.now()): BlockedIpRecord | null {
    const rec = this.data.blockedIps[ip];
    if (!rec) {
      return null;
    }
    if (new Date(rec.expiresAt).getTime() <= nowMs) {
      delete this.data.blockedIps[ip];
      this.save();
      return null;
    }
    return rec;
  }

  blockIp(ip: string, reason: string, durationMs = 15 * 60 * 1000): BlockedIpRecord {
    const now = Date.now();
    const rec: BlockedIpRecord = {
      ip,
      reason,
      blockedAt: new Date(now).toISOString(),
      expiresAt: new Date(now + durationMs).toISOString(),
    };
    this.data.blockedIps[ip] = rec;
    this.save();
    return rec;
  }

  unblockIp(ip: string): boolean {
    if (!this.data.blockedIps[ip]) {
      return false;
    }
    delete this.data.blockedIps[ip];
    this.save();
    return true;
  }

  getHomepageVideos(): HomepageVideosConfig {
    return this.data.homepageVideos;
  }

  updateHomepageVideos(patch: Partial<HomepageVideosConfig>): HomepageVideosConfig {
    const current = this.data.homepageVideos;
    const nextStages = patch.manufacturingStages
      ? patch.manufacturingStages
      : current.manufacturingStages.map((stage, idx) =>
          idx === 0 && patch.manufacturingVideoUrl
            ? { ...stage, videoUrl: patch.manufacturingVideoUrl }
            : stage
        );
    this.data.homepageVideos = {
      ...current,
      ...patch,
      manufacturingStages: nextStages,
      updatedAt: new Date().toISOString(),
    };
    this.save();
    return this.data.homepageVideos;
  }

  resetHomepageVideos(): HomepageVideosConfig {
    this.data.homepageVideos = {
      ...DEFAULT_HOMEPAGE_VIDEOS,
      manufacturingStages: DEFAULT_HOMEPAGE_VIDEOS.manufacturingStages.map((s) => ({ ...s })),
      updatedAt: new Date().toISOString(),
    };
    this.save();
    return this.data.homepageVideos;
  }

  getOverview(): {
    quotes: StoredQuote[];
    securityEvents: SecurityEvent[];
    blockedIps: BlockedIpRecord[];
    homepageVideos: HomepageVideosConfig;
  } {
    const now = Date.now();
    let changed = false;
    for (const [ip, rec] of Object.entries(this.data.blockedIps)) {
      if (new Date(rec.expiresAt).getTime() <= now) {
        delete this.data.blockedIps[ip];
        changed = true;
      }
    }
    if (changed) {
      this.save();
    }
    return {
      quotes: this.data.quotes,
      securityEvents: this.data.securityEvents,
      blockedIps: Object.values(this.data.blockedIps),
      homepageVideos: this.data.homepageVideos,
    };
  }

  exportBackup(): { exportedAt: string; quotes: StoredQuote[]; securityEvents: SecurityEvent[] } {
    return {
      exportedAt: new Date().toISOString(),
      quotes: this.data.quotes,
      securityEvents: this.data.securityEvents,
    };
  }

  restoreBackup(payload: unknown): { ok: boolean; error?: string; restoredQuotes?: number } {
    if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
      return { ok: false, error: 'صيغة النسخة الاحتياطية غير صالحة.' };
    }
    const obj = payload as Record<string, unknown>;
    if (!Array.isArray(obj.quotes)) {
      return { ok: false, error: 'ملف النسخة الاحتياطية لا يحتوي على قائمة طلبات صالحة.' };
    }
    const validQuotes: StoredQuote[] = [];
    for (const item of obj.quotes.slice(0, 200)) {
      if (!item || typeof item !== 'object' || Array.isArray(item)) {
        return { ok: false, error: 'أحد عناصر النسخة الاحتياطية تالف.' };
      }
      const q = item as Record<string, unknown>;
      if (
        typeof q.id !== 'string' ||
        typeof q.name !== 'string' ||
        typeof q.phone !== 'string' ||
        typeof q.service !== 'string'
      ) {
        return { ok: false, error: 'بيانات أحد الطلبات في النسخة الاحتياطية غير مكتملة.' };
      }
      const status: QuoteStatus =
        q.status === 'تمت المعاينة' || q.status === 'مكتمل' ? q.status : 'جديد';
      validQuotes.push({
        id: q.id.slice(0, 64),
        name: q.name.slice(0, 100),
        phone: q.phone.slice(0, 25),
        service: q.service.slice(0, 120),
        dimensions: typeof q.dimensions === 'string' ? q.dimensions.slice(0, 160) : '',
        notes: typeof q.notes === 'string' ? q.notes.slice(0, 600) : '',
        status,
        createdAt: typeof q.createdAt === 'string' ? q.createdAt : new Date().toISOString(),
      });
    }
    this.data.quotes = validQuotes;
    this.save();
    return { ok: true, restoredQuotes: validQuotes.length };
  }
}
