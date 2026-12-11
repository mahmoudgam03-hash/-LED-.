import React, { useCallback, useEffect, useRef, useState } from 'react';
import { MessageSquare, Phone, ShieldCheck, Volume2, VolumeX } from 'lucide-react';
import { AdminSecurityModal } from './components/AdminSecurityModal';
import { HeroSection } from './components/HeroSection';
import { IntroSplash } from './components/IntroSplash';
import { LettersGallerySection } from './components/LettersGallerySection';
import { ManufacturingShowcaseSection } from './components/ManufacturingShowcaseSection';
import { MediaModals } from './components/MediaModals';
import { Navbar, type SectionId } from './components/Navbar';
import { PortfolioAndVideosSection } from './components/PortfolioAndVideosSection';
import { PricingAndContactSection } from './components/PricingAndContactSection';
import { ServicesSection } from './components/ServicesSection';
import {
  DEFAULT_HOMEPAGE_VIDEOS,
  type HomepageVideosConfig,
  type VideoItem,
} from './data/catalog';
import {
  BUSINESS_PHONE_DISPLAY,
  buildWhatsAppUrl,
  formatQuoteWhatsAppMessage,
  isSearchCrawlerUserAgent,
  type QuoteFormData,
  validateQuoteForm,
} from './utils/filters';

const SECTION_IDS: SectionId[] = [
  'home',
  'manufacturing-video',
  'services',
  'letters-gallery',
  'gallery',
  'videos',
  'contact',
];

const SECTION_TITLES: Record<SectionId, string> = {
  home: 'مهندس محمود شعبان للدعاية والإعلان | حروف LED وواجهات بني مزار',
  'manufacturing-video': 'التصنيع والخامات الفاخرة – مهندس محمود شعبان للدعاية والإعلان',
  services: 'الخدمات (15 قسماً) – مهندس محمود شعبان للدعاية والإعلان',
  'letters-gallery': 'موسوعة الحروف الإعلانية (27 نوعاً) – مهندس محمود شعبان للدعاية والإعلان',
  gallery: 'معرض الأعمال ومكتبة الصور – مهندس محمود شعبان للدعاية والإعلان',
  videos: 'قاعة الفيديوهات والأعمال الحية – مهندس محمود شعبان للدعاية والإعلان',
  contact: 'اطلب السعر الآن وتواصل معنا – مهندس محمود شعبان للدعاية والإعلان',
};

function shouldAutoSkipIntro(): boolean {
  if (typeof window === 'undefined') {
    return false;
  }
  const params = new URLSearchParams(window.location.search);
  return params.get('autostart') === '1' || isSearchCrawlerUserAgent();
}

export default function App() {
  const [showIntro, setShowIntro] = useState<boolean>(() => !shouldAutoSkipIntro());
  const [audioMuted, setAudioMuted] = useState(true);
  const [activeSection, setActiveSection] = useState<SectionId>('home');
  const [videosConfig, setVideosConfig] = useState<HomepageVideosConfig>(DEFAULT_HOMEPAGE_VIDEOS);
  const [selectedServiceCategory, setSelectedServiceCategory] = useState<string>('الكل');
  const [selectedGalleryCategory, setSelectedGalleryCategory] = useState<string>('الكل');
  const [selectedVideoCategory, setSelectedVideoCategory] = useState<string>('الكل');
  const [selectedLetterCategory, setSelectedLetterCategory] = useState<string>('الكل');
  const [letterSearchQuery, setLetterSearchQuery] = useState<string>('');
  const [modalImage, setModalImage] = useState<{ src: string; title: string } | null>(null);
  const [activeVideo, setActiveVideo] = useState<VideoItem | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [adminModalOpen, setAdminModalOpen] = useState(false);

  const [quoteForm, setQuoteForm] = useState<QuoteFormData>({
    name: '',
    phone: '',
    service: 'واجهات الكلادينج الفاخرة',
    dimensions: '',
    notes: '',
  });
  const [selectedQuoteBanner, setSelectedQuoteBanner] = useState<string | null>(null);
  const [quoteError, setQuoteError] = useState<string | null>(null);
  const [quoteSuccessMessage, setQuoteSuccessMessage] = useState<string | null>(null);
  const [quoteSubmitting, setQuoteSubmitting] = useState(false);
  const [lastWhatsAppUrl, setLastWhatsAppUrl] = useState<string | null>(null);

  const audioContextRef = useRef<AudioContext | null>(null);
  const oscillatorRef = useRef<OscillatorNode | null>(null);
  const gainNodeRef = useRef<GainNode | null>(null);

  useEffect(() => {
    let active = true;
    fetch('/api/videos/config')
      .then((res) => (res.ok ? res.json() : null))
      .then((data: { ok?: boolean; videos?: HomepageVideosConfig } | null) => {
        if (active && data?.ok && data.videos) {
          setVideosConfig(data.videos);
        }
      })
      .catch(() => {
        // Keep bundled defaults when offline
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!showIntro) {
      return;
    }
    const timer = window.setTimeout(() => {
      setShowIntro(false);
    }, 7000);
    return () => window.clearTimeout(timer);
  }, [showIntro]);

  useEffect(() => {
    document.title = SECTION_TITLES[activeSection];
  }, [activeSection]);

  useEffect(() => {
    return () => {
      if (oscillatorRef.current) {
        try {
          oscillatorRef.current.stop();
          oscillatorRef.current.disconnect();
        } catch {
          // Ignore already stopped oscillator
        }
      }
      if (audioContextRef.current && audioContextRef.current.state !== 'closed') {
        audioContextRef.current.close().catch(() => {});
      }
    };
  }, []);

  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') {
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const id = entry.target.id as SectionId;
            if (SECTION_IDS.includes(id)) {
              setActiveSection(id);
            }
          }
        }
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: 0.05 }
    );

    SECTION_IDS.forEach((id) => {
      const el = document.getElementById(id);
      if (el) {
        observer.observe(el);
      }
    });

    return () => observer.disconnect();
  }, []);

  const navigateToSection = useCallback((section: SectionId) => {
    setActiveSection(section);
    setMobileMenuOpen(false);
    const el = document.getElementById(section);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const requestQuoteFor = useCallback(
    (productTitle?: string) => {
      const cleanTitle = (productTitle || 'تجهيز واجهة أو يافطة متكاملة حسب المقاس').trim().slice(0, 115);
      setQuoteForm((prev) => ({
        ...prev,
        service: cleanTitle,
      }));
      setSelectedQuoteBanner(cleanTitle);
      setQuoteError(null);
      setQuoteSuccessMessage(null);
      navigateToSection('contact');
      window.setTimeout(() => {
        const dimEl = document.getElementById('quote-name');
        if (dimEl) {
          dimEl.focus({ preventScroll: true });
        }
      }, 450);
    },
    [navigateToSection]
  );

  const toggleAudio = () => {
    if (audioMuted) {
      try {
        const AudioCtx =
          window.AudioContext ||
          (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        const ctx = new AudioCtx();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();

        osc.type = 'sine';
        osc.frequency.setValueAtTime(110, ctx.currentTime);
        gain.gain.setValueAtTime(0.04, ctx.currentTime);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();

        audioContextRef.current = ctx;
        oscillatorRef.current = osc;
        gainNodeRef.current = gain;
        setAudioMuted(false);
      } catch {
        setAudioMuted(true);
      }
    } else {
      if (oscillatorRef.current) {
        try {
          oscillatorRef.current.stop();
          oscillatorRef.current.disconnect();
        } catch {
          // Ignore stop errors
        }
      }
      if (audioContextRef.current && audioContextRef.current.state !== 'closed') {
        audioContextRef.current.close().catch(() => {});
      }
      oscillatorRef.current = null;
      audioContextRef.current = null;
      setAudioMuted(true);
    }
  };

  const handleUpdateQuoteField = (field: keyof QuoteFormData, value: string) => {
    setQuoteForm((prev) => ({ ...prev, [field]: value }));
    if (quoteError) {
      setQuoteError(null);
    }
  };

  const handleQuoteSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const validationError = validateQuoteForm(quoteForm);
    if (validationError) {
      setQuoteError(validationError);
      setQuoteSuccessMessage(null);
      return;
    }

    setQuoteSubmitting(true);
    setQuoteError(null);
    const message = formatQuoteWhatsAppMessage(quoteForm);
    const url = buildWhatsAppUrl(message);

    try {
      const response = await fetch('/api/quotes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(quoteForm),
      });
      const payload = (await response.json()) as { ok?: boolean; error?: string };
      if (!response.ok) {
        setQuoteError(payload.error ?? 'تعذر تسجيل الطلب. يرجى التحقق من البيانات والمحاولة مجدداً.');
        setQuoteSuccessMessage(null);
        return;
      }

      setLastWhatsAppUrl(url);
      setQuoteSuccessMessage(
        'تم تسجيل طلب السعر والمعاينة بنجاح! اضغط على الزر أدناه لإرسال التفاصيل مباشرة عبر واتساب.'
      );
      setQuoteForm((prev) => ({
        ...prev,
        dimensions: '',
        notes: '',
      }));
    } catch {
      setQuoteError('تعذر الاتصال بالخادم حالياً، يرجى المحاولة مجدداً.');
    } finally {
      setQuoteSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#050505] text-white relative selection:bg-amber-500 selection:text-black font-['Cairo',sans-serif]">
      {showIntro && <IntroSplash onDismiss={() => setShowIntro(false)} />}

      <Navbar
        activeSection={activeSection}
        mobileMenuOpen={mobileMenuOpen}
        onToggleMobileMenu={() => setMobileMenuOpen((prev) => !prev)}
        onNavigate={navigateToSection}
      />

      <main>
        <HeroSection
          videosConfig={videosConfig}
          onNavigate={navigateToSection}
          onRequestQuote={requestQuoteFor}
        />

        <ManufacturingShowcaseSection
          videosConfig={videosConfig}
          onOpenImage={(src, title) => setModalImage({ src, title })}
          onPlayVideo={setActiveVideo}
          onRequestQuote={requestQuoteFor}
        />

        <ServicesSection
          selectedCategory={selectedServiceCategory}
          onSelectCategory={setSelectedServiceCategory}
          onOpenImage={(src, title) => setModalImage({ src, title })}
          onPlayVideo={setActiveVideo}
          onRequestQuote={requestQuoteFor}
        />

        <LettersGallerySection
          selectedCategory={selectedLetterCategory}
          searchQuery={letterSearchQuery}
          onSelectCategory={setSelectedLetterCategory}
          onSearchChange={setLetterSearchQuery}
          onResetFilters={() => {
            setSelectedLetterCategory('الكل');
            setLetterSearchQuery('');
          }}
          onOpenImage={(src, title) => setModalImage({ src, title })}
          onPlayVideo={setActiveVideo}
          onRequestQuote={requestQuoteFor}
        />

        <PortfolioAndVideosSection
          selectedGalleryCategory={selectedGalleryCategory}
          onSelectGalleryCategory={setSelectedGalleryCategory}
          selectedVideoCategory={selectedVideoCategory}
          onSelectVideoCategory={setSelectedVideoCategory}
          onOpenImage={(src, title) => setModalImage({ src, title })}
          onPlayVideo={setActiveVideo}
          onRequestQuote={requestQuoteFor}
        />

        <PricingAndContactSection
          quoteForm={quoteForm}
          quoteError={quoteError}
          quoteSuccessMessage={quoteSuccessMessage}
          quoteSubmitting={quoteSubmitting}
          lastWhatsAppUrl={lastWhatsAppUrl}
          selectedQuoteBanner={selectedQuoteBanner}
          onUpdateField={handleUpdateQuoteField}
          onSubmitQuote={handleQuoteSubmit}
        />
      </main>

      {/* Compact Floating Action Dock (Slim vertical column in left gutter on sm+ viewports) */}
      <div className="hidden sm:flex fixed bottom-5 left-4 z-40 flex-col gap-2">
        <button
          type="button"
          onClick={toggleAudio}
          aria-label={audioMuted ? 'تشغيل الصوت الهادئ' : 'كتم الصوت'}
          title={audioMuted ? 'تشغيل الصوت الهادئ' : 'كتم الصوت'}
          className={`w-10 h-10 rounded-xl border backdrop-blur-md shadow-xl flex items-center justify-center transition cursor-pointer ${
            audioMuted
              ? 'bg-zinc-900/90 text-amber-400 border-amber-500/35 hover:bg-amber-500 hover:text-black'
              : 'bg-amber-500 text-black border-amber-300'
          }`}
        >
          {audioMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
        </button>

        <a
          href={buildWhatsAppUrl(
            'مرحباً مهندس محمود شعبان، أود طلب السعر والتفاصيل لخدمات الدعاية والإعلان والواجهات حسب المقاس المطلوب'
          )}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="تواصل معنا عبر واتساب"
          title="تواصل معنا عبر واتساب"
          className="w-10 h-10 bg-green-600 hover:bg-green-500 text-white rounded-xl shadow-[0_0_20px_rgba(34,197,94,0.45)] transition flex items-center justify-center"
        >
          <MessageSquare className="w-4 h-4" />
        </a>

        <a
          href={`tel:${BUSINESS_PHONE_DISPLAY}`}
          aria-label="اتصال هاتفي مباشر"
          title="اتصال هاتفي مباشر"
          className="w-10 h-10 bg-amber-500 hover:bg-amber-400 text-black rounded-xl shadow-[0_0_20px_rgba(217,119,6,0.45)] transition flex items-center justify-center"
        >
          <Phone className="w-4 h-4" />
        </a>
      </div>

      <MediaModals
        modalImage={modalImage}
        activeVideo={activeVideo}
        onCloseImage={() => setModalImage(null)}
        onCloseVideo={() => setActiveVideo(null)}
        onRequestQuote={requestQuoteFor}
      />

      <AdminSecurityModal
        open={adminModalOpen}
        onClose={() => setAdminModalOpen(false)}
        videosConfig={videosConfig}
        onVideosUpdated={setVideosConfig}
      />

      <footer className="bg-zinc-950 border-t border-amber-500/20 py-10 px-4 mt-12">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-right">
          <div>
            <h3 className="text-lg sm:text-xl font-black text-white mb-1">
              مهندس <span className="gold-gradient-text">محمود شعبان</span> للدعاية والإعلان والتكنولوجيا
            </h3>
            <p className="text-gray-400 text-xs sm:text-sm">
              محافظة المنيا، مركز بني مزار · هاتف: {BUSINESS_PHONE_DISPLAY} · التسعير بالتواصل المباشر حسب المقاس · © 2026
            </p>
          </div>

          <nav aria-label="روابط التذييل" className="flex flex-wrap items-center justify-center gap-5">
            <a
              href="#manufacturing-video"
              onClick={(e) => {
                e.preventDefault();
                navigateToSection('manufacturing-video');
              }}
              className="text-sm text-gray-300 hover:text-amber-400 transition whitespace-nowrap"
            >
              التصنيع والتركيب
            </a>
            <a
              href="#services"
              onClick={(e) => {
                e.preventDefault();
                navigateToSection('services');
              }}
              className="text-sm text-gray-300 hover:text-amber-400 transition whitespace-nowrap"
            >
              الخدمات
            </a>
            <a
              href="#letters-gallery"
              onClick={(e) => {
                e.preventDefault();
                navigateToSection('letters-gallery');
              }}
              className="text-sm text-gray-300 hover:text-amber-400 transition whitespace-nowrap"
            >
              عالم الحروف
            </a>
            <a
              href="#gallery"
              onClick={(e) => {
                e.preventDefault();
                navigateToSection('gallery');
              }}
              className="text-sm text-gray-300 hover:text-amber-400 transition whitespace-nowrap"
            >
              المعرض
            </a>
            <a
              href="#videos"
              onClick={(e) => {
                e.preventDefault();
                navigateToSection('videos');
              }}
              className="text-sm text-gray-300 hover:text-amber-400 transition whitespace-nowrap"
            >
              الفيديوهات
            </a>
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault();
                navigateToSection('contact');
              }}
              className="text-sm text-amber-400 font-bold hover:text-amber-300 transition whitespace-nowrap"
            >
              اطلب السعر الآن
            </a>
            <button
              type="button"
              onClick={() => setAdminModalOpen(true)}
              className="text-xs text-gray-400 hover:text-amber-400 transition inline-flex items-center gap-1 whitespace-nowrap cursor-pointer"
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>إدارة النظام والأمان</span>
            </button>
          </nav>
        </div>
      </footer>
    </div>
  );
}

