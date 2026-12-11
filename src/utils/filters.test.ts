import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import QRCode from 'qrcode';
import {
  CRAFT_SHOWCASE_ITEMS,
  DEFAULT_HOMEPAGE_VIDEOS,
  GALLERY_ITEMS,
  IMAGE_LIBRARY,
  IMAGE_LIBRARY_CATEGORIES,
  LETTERS_GALLERY,
  SERVICES,
  VIDEO_CATEGORIES,
  VIDEOS,
} from '../data/catalog';
import {
  buildContactVCard,
  buildQrPayload,
  buildWhatsAppUrl,
  filterGallery,
  filterLetters,
  filterLibraryPhotos,
  filterServices,
  filterVideos,
  formatQuoteWhatsAppMessage,
  isHomepageVideosDistinct,
  isSearchCrawlerUserAgent,
  validateQuoteForm,
} from './filters';

test('catalog contains required counts, zero banned collages/screenshots, and verified files on disk', () => {
  assert.equal(SERVICES.length, 15);
  assert.equal(LETTERS_GALLERY.length, 27);
  assert.equal(GALLERY_ITEMS.length, 9);
  assert.equal(VIDEOS.length, 24);
  assert.equal(IMAGE_LIBRARY_CATEGORIES.length, 17);
  assert.equal(IMAGE_LIBRARY.length, 38);

  const localImageUrls = [
    ...SERVICES.flatMap((s) => [s.image, s.videoThumb]),
    ...LETTERS_GALLERY.flatMap((l) => [l.image, l.videoThumb]),
    ...GALLERY_ITEMS.map((g) => g.image),
    ...IMAGE_LIBRARY.map((p) => p.image),
  ];

  const bannedFragments = [
    'unsplash.com',
    'picsum.photos',
    'placeholder',
    'Screenshot_',
    '6b595055',
    'eda97567',
    'ae3ed696',
  ];

  for (const url of localImageUrls) {
    for (const fragment of bannedFragments) {
      assert.equal(
        url.includes(fragment),
        false,
        `Found banned/corrupt/screenshot image reference (${fragment}): ${url}`
      );
    }
    assert.ok(
      url.startsWith('/assets/library/') || url === '/assets/aistudio/00_homepage_hero.jpg',
      `Expected organized library asset path or hero image, got: ${url}`
    );

    const diskPath = path.resolve(process.cwd(), 'public', url.replace(/^\/+/, ''));
    assert.ok(fs.existsSync(diskPath), `Missing image asset on disk: ${diskPath}`);
    assert.ok(fs.statSync(diskPath).size > 10000, `Unexpectedly tiny image asset: ${diskPath}`);
  }
});

test('all videos, letters, and services use real active MP4 playlists with zero dead preview links', () => {
  assert.equal(new Set(VIDEOS.map((v) => v.videoUrl)).size, VIDEOS.length);
  assert.equal(new Set(VIDEOS.map((v) => v.thumbnail)).size, VIDEOS.length);

  for (const vid of VIDEOS) {
    assert.ok(
      vid.videoUrl.startsWith('https://assets.mixkit.co/videos/') &&
        vid.videoUrl.endsWith('-720.mp4'),
      `Invalid video URL in VIDEOS: ${vid.videoUrl}`
    );
    assert.equal(vid.videoUrl.includes('/videos/preview/'), false);
    assert.ok(vid.thumbnail.startsWith('https://assets.mixkit.co/videos/'));
    assert.ok(vid.style.length > 2);
  }

  for (const letter of LETTERS_GALLERY) {
    assert.ok(
      letter.videos.length >= 3,
      `Expected >= 3 videos for letter ${letter.id}, got ${letter.videos.length}`
    );
    assert.equal(new Set(letter.videos.map((c) => c.videoUrl)).size, letter.videos.length);
    assert.equal(letter.videoUrl.includes('/videos/preview/'), false);
  }

  for (const service of SERVICES) {
    assert.ok(
      service.videos.length >= 3,
      `Expected >= 3 videos for service ${service.id}, got ${service.videos.length}`
    );
    assert.equal(new Set(service.videos.map((c) => c.videoUrl)).size, service.videos.length);
    assert.equal(service.videoUrl.includes('/videos/preview/'), false);
  }
});

test('all services and craft showcase remove fixed numeric prices and #pricing section does not exist', () => {
  for (const service of SERVICES) {
    assert.equal(service.priceRange.includes('ج.م'), false);
    assert.equal(/\d/.test(service.priceRange), false);
    assert.ok(service.title.length <= 120);
  }
  for (const letter of LETTERS_GALLERY) {
    assert.ok(letter.title.length <= 120);
  }

  assert.equal(CRAFT_SHOWCASE_ITEMS.length, 9);
  assert.equal(new Set(CRAFT_SHOWCASE_ITEMS.map((c) => c.image)).size, CRAFT_SHOWCASE_ITEMS.length);
  for (const item of CRAFT_SHOWCASE_ITEMS) {
    const diskPath = path.resolve(process.cwd(), 'public', item.image.replace(/^\/+/, ''));
    assert.ok(fs.existsSync(diskPath), `Missing craft showcase image: ${diskPath}`);
  }

  assert.equal(isHomepageVideosDistinct(DEFAULT_HOMEPAGE_VIDEOS), true);
  assert.equal(DEFAULT_HOMEPAGE_VIDEOS.manufacturingStages.length, 4);

  const pricingSectionSrc = fs.readFileSync(
    path.resolve(process.cwd(), 'src/components/PricingAndContactSection.tsx'),
    'utf8'
  );
  assert.equal(pricingSectionSrc.includes('id="pricing"'), false);
});

test('catalog images are strictly unique within each section and library', () => {
  assert.equal(new Set(SERVICES.map((s) => s.image)).size, SERVICES.length);
  assert.equal(new Set(LETTERS_GALLERY.map((l) => l.image)).size, LETTERS_GALLERY.length);
  assert.equal(new Set(GALLERY_ITEMS.map((g) => g.image)).size, GALLERY_ITEMS.length);
  assert.equal(new Set(IMAGE_LIBRARY.map((p) => p.image)).size, IMAGE_LIBRARY.length);
});

test('filterServices, filterGallery, filterLibraryPhotos, and filterVideos filter accurately', () => {
  assert.equal(filterServices(SERVICES, 'الكل').length, 15);
  const illuminated = filterServices(SERVICES, 'إضاءة وتقنيات');
  assert.ok(illuminated.length > 0 && illuminated.every((s) => s.category === 'إضاءة وتقنيات'));

  assert.equal(filterGallery(GALLERY_ITEMS, 'الكل').length, 9);
  const storefronts = filterGallery(GALLERY_ITEMS, 'واجهات');
  assert.equal(storefronts.length, 2);

  assert.equal(filterLibraryPhotos(IMAGE_LIBRARY, 'الكل').length, 38);
  for (const category of IMAGE_LIBRARY_CATEGORIES) {
    const matches = filterLibraryPhotos(IMAGE_LIBRARY, category.id);
    assert.ok(matches.length >= 1, `Expected >= 1 photo in library category ${category.id}`);
    assert.ok(matches.every((p) => p.categoryId === category.id));
  }

  assert.equal(filterVideos(VIDEOS, 'الكل').length, 24);
  for (const category of VIDEO_CATEGORIES.filter((c) => c !== 'الكل')) {
    const matches = filterVideos(VIDEOS, category);
    assert.equal(matches.length, 4, `Expected 4 videos in category ${category}`);
    assert.ok(matches.every((v) => v.category === category));
  }
});

test('filterLetters supports category and multi-field Arabic/English search including Soft & Drop Shadow', () => {
  assert.equal(filterLetters(LETTERS_GALLERY, 'الكل', '').length, 27);
  const infinity = filterLetters(LETTERS_GALLERY, 'انفينيتي', '');
  assert.equal(infinity.length, 5);

  const neonSearch = filterLetters(LETTERS_GALLERY, 'الكل', 'Neon Flex');
  assert.equal(neonSearch.length, 1);
  assert.equal(neonSearch[0].id, 15);

  const softSearch = filterLetters(LETTERS_GALLERY, 'الكل', 'Soft Letters');
  assert.equal(softSearch.length, 1);
  assert.equal(softSearch[0].id, 26);

  const dropShadowSearch = filterLetters(LETTERS_GALLERY, 'الكل', 'Drop Shadow');
  assert.equal(dropShadowSearch.length, 1);
  assert.equal(dropShadowSearch[0].id, 27);

  const lightingSearch = filterLetters(LETTERS_GALLERY, 'الكل', 'هالة');
  assert.ok(lightingSearch.length >= 2);
});

test('validateQuoteForm and WhatsApp message builder handle validation properly', () => {
  assert.ok(
    validateQuoteForm({ name: '  ', phone: '01155709023', service: 'كلادينج', dimensions: '', notes: '' })
  );
  assert.ok(
    validateQuoteForm({ name: 'أحمد', phone: '1234', service: 'كلادينج', dimensions: '', notes: '' })
  );
  assert.equal(
    validateQuoteForm({ name: 'أحمد علي', phone: '01155709023', service: 'كلادينج', dimensions: '5x2', notes: '' }),
    null
  );

  const url = buildWhatsAppUrl('مرحباً مهندس محمود');
  assert.ok(url.startsWith('https://wa.me/201155709023?text='));
  const msg = formatQuoteWhatsAppMessage({
    name: 'شركة النور',
    phone: '01155709023',
    service: 'واجهات الكلادينج الفاخرة',
    dimensions: '',
    notes: '',
  });
  assert.ok(msg.includes('شركة النور'));
  assert.ok(msg.includes('01155709023'));
  assert.ok(msg.includes('حسب المقاس'));
});

test('QR payloads and QRCode generator produce valid scannable vCard and contact QR codes', async () => {
  const vcard = buildContactVCard();
  assert.ok(vcard.startsWith('BEGIN:VCARD'));
  assert.ok(vcard.includes('FN:مهندس محمود شعبان'));
  assert.ok(vcard.includes('+201155709023'));
  assert.ok(vcard.includes('mahmoudgam03@gmail.com'));
  assert.ok(vcard.includes('بني مزار'));

  assert.ok(buildQrPayload('whatsapp').startsWith('https://wa.me/201155709023'));
  assert.equal(buildQrPayload('tel'), 'tel:+201155709023');

  const dataUrl = await QRCode.toDataURL(vcard, { errorCorrectionLevel: 'M' });
  assert.ok(dataUrl.startsWith('data:image/png;base64,'));
  assert.ok(dataUrl.length > 500);
});

test('SEO metadata, canonical URL, sitemap.xml, robots.txt, and crawler helper are configured properly', () => {
  assert.equal(isSearchCrawlerUserAgent('Mozilla/5.0 (compatible; Googlebot/2.1; +http://www.google.com/bot.html)'), true);
  assert.equal(isSearchCrawlerUserAgent('Google-InspectionTool/1.0'), true);
  assert.equal(isSearchCrawlerUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/130.0.0.0'), false);

  const root = process.cwd();
  const indexHtml = fs.readFileSync(path.resolve(root, 'index.html'), 'utf8');
  assert.ok(indexHtml.includes('<link rel="canonical" href="https://mahmoud-shaaban.ai.studio/" />'));
  assert.ok(indexHtml.includes('AanI9OB8FVssGBAAGwoBt9hPLPsYwsh8Chks8ckG_FE'));
  assert.ok(indexHtml.includes('name="twitter:image"'));
  assert.ok(indexHtml.includes('property="og:url" content="https://mahmoud-shaaban.ai.studio/"'));
  assert.ok(!indexHtml.includes('run.app'));

  const sitemap = fs.readFileSync(path.resolve(root, 'public', 'sitemap.xml'), 'utf8');
  assert.ok(sitemap.includes('<loc>https://mahmoud-shaaban.ai.studio/</loc>'));
  assert.ok(!sitemap.includes('run.app'));

  const robots = fs.readFileSync(path.resolve(root, 'public', 'robots.txt'), 'utf8');
  assert.ok(robots.includes('Allow: /'));
  assert.ok(robots.includes('Sitemap: https://mahmoud-shaaban.ai.studio/sitemap.xml'));
});

