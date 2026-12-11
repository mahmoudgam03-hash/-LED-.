import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import type { AddressInfo } from 'node:net';
import {
  SecurityStore,
  SlidingWindowRateLimiter,
  createSessionToken,
  hashPassword,
  inspectValueForThreats,
  isSafeVideoAssetUrl,
  isTrustedSameOrigin,
  resolveConfinedFilePath,
  validateUploadMetadata,
  validateVideoConfigInput,
  validateVideoUploadBuffer,
  verifyPasswordHash,
  verifySessionToken,
} from './security';

process.env.NODE_TEST_ONLY = 'true';

test('scrypt password hashing and HMAC Bearer tokens verify and reject tampering', () => {
  const hash = hashPassword('StrongSignagePass!2026');
  assert.ok(hash.startsWith('scrypt:'));
  assert.equal(verifyPasswordHash('StrongSignagePass!2026', hash), true);
  assert.equal(verifyPasswordHash('WrongPass', hash), false);

  const revoked = new Set<string>();
  const token = createSessionToken(3600);
  const verified = verifySessionToken(token, revoked);
  assert.ok(verified);
  assert.equal(verified?.sub, 'admin');

  // Tampered token must fail
  const tampered = `${token.slice(0, -4)}XXXX`;
  assert.equal(verifySessionToken(tampered, revoked), null);

  // Revoked token must fail
  if (verified) {
    revoked.add(verified.jti);
  }
  assert.equal(verifySessionToken(token, revoked), null);
});

test('threat detector blocks XSS, SQLi, NoSQL operator injection, and path traversal', () => {
  assert.equal(inspectValueForThreats({ name: '<img src=x onerror=alert(1)>' }).detected, true);
  assert.equal(inspectValueForThreats({ notes: "' OR '1'='1" }).detected, true);
  assert.equal(inspectValueForThreats({ filter: { $gt: '' } }).detected, true);
  assert.equal(inspectValueForThreats({ file: '../../etc/passwd' }).detected, true);

  assert.equal(
    inspectValueForThreats({
      name: 'شركة النور للتجارة',
      phone: '01155709023',
      dimensions: '5 متر × 2 متر',
    }).detected,
    false
  );
});

test('path confinement blocks directory traversal escapes', () => {
  const base = path.join(os.tmpdir(), 'ms-confinement-test');
  const safe = resolveConfinedFilePath(base, 'app-store.json');
  assert.ok(safe.startsWith(path.resolve(base) + path.sep));

  assert.throws(() => resolveConfinedFilePath(base, '../../etc/passwd'), /PATH_CONFINEMENT_VIOLATION/);
});

test('upload validator blocks traversal, unsafe extensions, and mismatched magic bytes', () => {
  assert.equal(
    validateUploadMetadata({
      fileName: '../../evil.php',
      mimeType: 'application/x-php',
      sizeBytes: 1200,
    }).allowed,
    false
  );

  assert.equal(
    validateUploadMetadata({
      fileName: 'photo.jpg',
      mimeType: 'image/jpeg',
      sizeBytes: 1024,
      headerHex: '4D5A9000', // MZ executable header disguised as JPG
    }).allowed,
    false
  );

  const valid = validateUploadMetadata({
    fileName: 'storefront-design.jpg',
    mimeType: 'image/jpeg',
    sizeBytes: 102400,
    headerHex: 'FFD8FFE0',
  });
  assert.equal(valid.allowed, true);
  assert.equal(valid.safeName, 'storefront-design.jpg');
});

test('rate limiter and SecurityStore enforce setup lock, IP blocking, and backup validation', () => {
  const limiter = new SlidingWindowRateLimiter(3, 60_000);
  assert.equal(limiter.consume('1.2.3.4', 1000).allowed, true);
  assert.equal(limiter.consume('1.2.3.4', 2000).allowed, true);
  assert.equal(limiter.consume('1.2.3.4', 3000).allowed, true);
  assert.equal(limiter.consume('1.2.3.4', 4000).allowed, false);

  const tmpDir = fs.mkdtempSync(path.join(os.tmpdir(), 'ms-sec-store-'));
  try {
    const store = new SecurityStore(tmpDir);
    assert.equal(store.needsInitialSetup(), true);
    assert.equal(store.claimInitialAdmin('MySecretAdmin99!'), true);
    assert.equal(store.needsInitialSetup(), false);
    assert.equal(store.claimInitialAdmin('SecondAttempt!'), false);
    assert.equal(store.verifyAdminPassword('MySecretAdmin99!'), true);

    store.blockIp('9.9.9.9', 'TEST_BLOCK', 60_000);
    assert.ok(store.isIpBlocked('9.9.9.9'));
    assert.equal(store.unblockIp('9.9.9.9'), true);
    assert.equal(store.isIpBlocked('9.9.9.9'), null);
  } finally {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }
});

test('origin verification rejects untrusted cross-origin mutations and accepts matching host', () => {
  assert.equal(isTrustedSameOrigin('https://evil.attacker', 'localhost:3000', undefined), false);
  assert.equal(isTrustedSameOrigin('http://localhost:3000', 'localhost:3000', undefined), true);
  assert.equal(isTrustedSameOrigin(undefined, 'localhost:3000', undefined), true);
});

test('Express HTTP routes enforce headers, auth boundaries, threat blocking, and quote persistence', async () => {
  const { createApp } = await import('../server');
  const httpTestDir = fs.mkdtempSync(path.join(os.tmpdir(), 'mahmoud-http-test-'));
  const app = createApp({ dataDir: httpTestDir });
  const server = app.listen(0);
  const { port } = server.address() as AddressInfo;
  const baseUrl = `http://127.0.0.1:${port}`;

  try {
    // 1. Security headers check (including iframe-compatible lack of X-Frame-Options)
    const healthRes = await fetch(`${baseUrl}/api/health`);
    assert.equal(healthRes.status, 200);
    assert.equal(healthRes.headers.get('x-content-type-options'), 'nosniff');
    assert.equal(healthRes.headers.get('referrer-policy'), 'strict-origin-when-cross-origin');
    assert.equal(healthRes.headers.get('x-frame-options'), null);

    // 2. Unauthenticated admin overview must return 401
    const unauthOverview = await fetch(`${baseUrl}/api/admin/overview`, {
      headers: { 'x-forwarded-for': '203.0.113.10' },
    });
    assert.equal(unauthOverview.status, 401);

    // 3. Cross-origin POST must return 403
    const crossOrigin = await fetch(`${baseUrl}/api/quotes`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Origin: 'https://malicious.example',
        'x-forwarded-for': '203.0.113.11',
      },
      body: JSON.stringify({
        name: 'عميل',
        phone: '01155709023',
        service: 'كلادينج',
      }),
    });
    assert.equal(crossOrigin.status, 403);

    // 4. XSS payload is blocked and triggers defensive IP block
    const xssRes = await fetch(`${baseUrl}/api/quotes`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-forwarded-for': '203.0.113.99',
      },
      body: JSON.stringify({
        name: '<script>alert(1)</script>',
        phone: '01155709023',
        service: 'كلادينج',
      }),
    });
    assert.equal(xssRes.status, 400);

    // Subsequent request from offending IP is rate/block restricted
    const blockedFollowUp = await fetch(`${baseUrl}/api/quotes`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-forwarded-for': '203.0.113.99',
      },
      body: JSON.stringify({
        name: 'أحمد',
        phone: '01155709023',
        service: 'كلادينج',
      }),
    });
    assert.equal(blockedFollowUp.status, 429);

    // 5. Legitimate quote succeeds with 201
    const validQuote = await fetch(`${baseUrl}/api/quotes`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-forwarded-for': '203.0.113.20',
      },
      body: JSON.stringify({
        name: 'مؤسسة النجاح',
        phone: '01155709023',
        service: 'واجهات الكلادينج الفاخرة',
        dimensions: '6 متر × 2 متر',
        notes: 'مطلوب معاينة',
      }),
    });
    assert.equal(validQuote.status, 201);
    const quoteBody = (await validQuote.json()) as { ok: boolean; quote: { id: string } };
    assert.equal(quoteBody.ok, true);
    assert.ok(quoteBody.quote.id);

    // 6. Public homepage video config is readable, while PUT /api/admin/videos requires auth
    const publicVideos = await fetch(`${baseUrl}/api/videos/config`);
    assert.equal(publicVideos.status, 200);
    const publicVideosJson = (await publicVideos.json()) as {
      ok: boolean;
      videos: { heroVideoUrl: string; manufacturingVideoUrl: string };
    };
    assert.equal(publicVideosJson.ok, true);
    assert.notEqual(
      publicVideosJson.videos.heroVideoUrl,
      publicVideosJson.videos.manufacturingVideoUrl
    );

    const unauthVideoUpdate = await fetch(`${baseUrl}/api/admin/videos`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        'x-forwarded-for': '203.0.113.22',
      },
      body: JSON.stringify({ reset: true }),
    });
    assert.equal(unauthVideoUpdate.status, 401);

    // 7. SEO & Crawlability endpoints serve proper MIME types and canonical redirect
    const robotsRes = await fetch(`${baseUrl}/robots.txt`);
    assert.equal(robotsRes.status, 200);
    assert.ok((robotsRes.headers.get('content-type') || '').includes('text/plain'));
    assert.ok((await robotsRes.text()).includes('https://mahmoud-shaaban.ai.studio/sitemap.xml'));

    const sitemapRes = await fetch(`${baseUrl}/sitemap.xml`);
    assert.equal(sitemapRes.status, 200);
    assert.ok((sitemapRes.headers.get('content-type') || '').includes('application/xml'));
    assert.ok((await sitemapRes.text()).includes('<loc>https://mahmoud-shaaban.ai.studio/</loc>'));

    const faviconRes = await fetch(`${baseUrl}/favicon.svg`);
    assert.equal(faviconRes.status, 200);
    assert.ok((faviconRes.headers.get('content-type') || '').includes('image/svg+xml'));

    const indexRedirectRes = await fetch(`${baseUrl}/index.html`, { redirect: 'manual' });
    assert.equal(indexRedirectRes.status, 301);
    assert.equal(indexRedirectRes.headers.get('location'), '/');
  } finally {
    server.close();
    fs.rmSync(httpTestDir, { recursive: true, force: true });
  }
});

test('video URL and MP4/WebM upload validators enforce SSRF, XSS, and magic-byte bounds', () => {
  assert.equal(isSafeVideoAssetUrl('https://assets.mixkit.co/videos/4246/4246-720.mp4'), true);
  assert.equal(isSafeVideoAssetUrl('/uploads/videos/hero_123.mp4'), true);
  assert.equal(isSafeVideoAssetUrl('javascript:alert(1)'), false);
  assert.equal(isSafeVideoAssetUrl('https://127.0.0.1/evil.mp4'), false);
  assert.equal(isSafeVideoAssetUrl('https://169.254.169.254/latest'), false);

  const validConfig = validateVideoConfigInput({
    heroVideoUrl: 'https://assets.mixkit.co/videos/4246/4246-720.mp4',
    heroTitle: 'فيديو الواجهة الرئيسي',
    manufacturingVideoUrl: 'https://assets.mixkit.co/videos/24081/24081-720.mp4',
    manufacturingTitle: 'فيديو التصنيع الهندسي',
  });
  assert.equal(validConfig.ok, true);

  const badUrlConfig = validateVideoConfigInput({
    heroVideoUrl: 'http://localhost:3000/bad.mp4',
    heroTitle: 'فيديو',
    manufacturingVideoUrl: 'https://assets.mixkit.co/videos/24081/24081-720.mp4',
    manufacturingTitle: 'فيديو التصنيع',
  });
  assert.equal(badUrlConfig.ok, false);

  // Valid MP4 magic bytes ('ftyp' at offset 4)
  const validMp4 = Buffer.from([0x00, 0x00, 0x00, 0x20, 0x66, 0x74, 0x79, 0x70, 0x69, 0x73, 0x6f, 0x6d]);
  assert.equal(validateVideoUploadBuffer('promo.mp4', 'video/mp4', validMp4).allowed, true);

  // Disguised EXE ('MZ') must fail
  const fakeMp4 = Buffer.from([0x4d, 0x5a, 0x90, 0x00, 0x03, 0x00, 0x00, 0x00, 0x04, 0x00, 0x00, 0x00]);
  assert.equal(validateVideoUploadBuffer('evil.mp4', 'video/mp4', fakeMp4).allowed, false);
  assert.equal(validateVideoUploadBuffer('../../evil.mp4', 'video/mp4', validMp4).allowed, false);
});
