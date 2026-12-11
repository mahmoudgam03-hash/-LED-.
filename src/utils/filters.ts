import type {
  GalleryItem,
  HomepageVideosConfig,
  LetterItem,
  LibraryPhoto,
  ServiceItem,
  VideoItem,
} from '../data/catalog';

export const BUSINESS_NAME = 'مهندس محمود شعبان';
export const BUSINESS_FULL_NAME = 'مهندس محمود شعبان للدعاية والإعلان والتكنولوجيا';
export const BUSINESS_PROFESSION =
  'مهندس دعاية وإعلان وتكنولوجيا - تصميم وتصنيع الحروف المضيئة واليفط الحديثة';
export const BUSINESS_LOCATION = 'بني مزار - المنيا - مصر';
export const BUSINESS_PHONE_DISPLAY = '01155709023';
export const BUSINESS_PHONE_INTL = '+201155709023';
export const BUSINESS_WHATSAPP_INTL = '201155709023';
export const BUSINESS_EMAIL = 'mahmoudgam03@gmail.com';
export const PRICE_POLICY_LABEL = 'السعر حسب التواصل والمقاس';

export type QrMode = 'vcard' | 'whatsapp' | 'tel';

export interface QuoteFormData {
  name: string;
  phone: string;
  service: string;
  dimensions: string;
  notes: string;
}

export function isHomepageVideosDistinct(videos: HomepageVideosConfig): boolean {
  if (!videos.heroVideoUrl || !videos.manufacturingVideoUrl) {
    return false;
  }
  if (videos.heroVideoUrl === videos.manufacturingVideoUrl) {
    return false;
  }
  const stageUrls = videos.manufacturingStages.map((s) => s.videoUrl);
  return !stageUrls.includes(videos.heroVideoUrl);
}

export function filterServices(services: ServiceItem[], category: string): ServiceItem[] {
  if (!category || category === 'الكل') {
    return services;
  }
  return services.filter((item) => item.category === category);
}

export function filterGallery(items: GalleryItem[], category: string): GalleryItem[] {
  if (!category || category === 'الكل') {
    return items;
  }
  return items.filter((item) => item.category === category);
}

export function filterLibraryPhotos(photos: LibraryPhoto[], categoryId: string): LibraryPhoto[] {
  if (!categoryId || categoryId === 'الكل') {
    return photos;
  }
  return photos.filter((photo) => photo.categoryId === categoryId);
}

export function filterVideos(videos: VideoItem[], category: string): VideoItem[] {
  if (!category || category === 'الكل') {
    return videos;
  }
  return videos.filter((item) => item.category === category);
}

export function filterLetters(
  letters: LetterItem[],
  category: string,
  searchQuery: string
): LetterItem[] {
  const normalizedQuery = searchQuery.trim().toLowerCase();
  return letters.filter((item) => {
    const matchesCategory = !category || category === 'الكل' || item.category === category;
    if (!normalizedQuery) {
      return matchesCategory;
    }
    const matchesSearch =
      item.title.toLowerCase().includes(normalizedQuery) ||
      item.material.toLowerCase().includes(normalizedQuery) ||
      item.lighting.toLowerCase().includes(normalizedQuery) ||
      item.desc.toLowerCase().includes(normalizedQuery);
    return matchesCategory && matchesSearch;
  });
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BUSINESS_WHATSAPP_INTL}?text=${encodeURIComponent(message)}`;
}

export function buildContactVCard(): string {
  return [
    'BEGIN:VCARD',
    'VERSION:3.0',
    `FN:${BUSINESS_NAME}`,
    'N:شعبان;محمود;;مهندس;',
    `ORG:${BUSINESS_FULL_NAME}`,
    `TITLE:${BUSINESS_PROFESSION}`,
    `TEL;TYPE=CELL,VOICE:${BUSINESS_PHONE_INTL}`,
    `EMAIL;TYPE=WORK:${BUSINESS_EMAIL}`,
    'ADR;TYPE=WORK:;;بني مزار;المنيا;;مصر',
    'NOTE:تصميم وتصنيع واجهات الكلادينج والحروف المضيئة والنيون ومعارض السيارات - التواصل المباشر لتحديد السعر حسب المقاس',
    'END:VCARD',
  ].join('\r\n');
}

export function buildQrPayload(mode: QrMode): string {
  switch (mode) {
    case 'whatsapp':
      return buildWhatsAppUrl(
        'مرحباً مهندس محمود شعبان، أتواصل معك عبر الباركود لطلب السعر حسب المقاس المطلوب'
      );
    case 'tel':
      return `tel:${BUSINESS_PHONE_INTL}`;
    case 'vcard':
    default:
      return buildContactVCard();
  }
}

export function validateQuoteForm(form: QuoteFormData): string | null {
  const name = form.name.trim();
  if (name.length < 2 || name.length > 100) {
    return 'يرجى إدخال الاسم الكريم أو اسم النشاط التجاري (من حرفين إلى 100 حرف).';
  }
  const digits = form.phone.replace(/\D/g, '');
  if (digits.length < 10 || digits.length > 15) {
    return 'يرجى إدخال رقم هاتف صحيح مكون من 10 إلى 15 رقماً.';
  }
  if (!form.service.trim()) {
    return 'يرجى اختيار الخدمة أو نوع الحرف المطلوب.';
  }
  if (form.dimensions.length > 160 || form.notes.length > 600) {
    return 'النص المدخل أطول من الحد المسموح به.';
  }
  return null;
}

export function formatQuoteWhatsAppMessage(form: QuoteFormData): string {
  return [
    'طلب سعر شخصي ومعاينة (حسب المقاس والخامة المطلوبة):',
    `الاسم: ${form.name.trim()}`,
    `الهاتف: ${form.phone.trim()}`,
    `المنتج / الخدمة: ${form.service}`,
    `المقاسات: ${form.dimensions.trim() || 'يرجى تحديدها أثناء المعاينة'}`,
    `ملاحظات: ${form.notes.trim() || 'لا توجد'}`,
  ].join('\n');
}

export function isSearchCrawlerUserAgent(userAgent?: string): boolean {
  const ua =
    userAgent ?? (typeof navigator !== 'undefined' ? navigator.userAgent : '');
  if (!ua) {
    return false;
  }
  return /googlebot|google-inspectiontool|adsbot-google|storebot-google|bingbot|yandexbot|duckduckbot|slurp|baiduspider|facebookexternalhit|twitterbot|whatsapp|linkedinbot/i.test(
    ua
  );
}
