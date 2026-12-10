import React, { useEffect, useRef, useState } from 'react';
import {
  Clock,
  Eye,
  Film,
  Layers,
  MessageSquare,
  Pause,
  Play,
  ShieldCheck,
  Sparkles,
  Volume2,
  VolumeX,
  Zap,
} from 'lucide-react';
import { DEFAULT_HOMEPAGE_VIDEOS, type HomepageVideosConfig } from '../data/catalog';
import { buildWhatsAppUrl } from '../utils/filters';
import type { SectionId } from './Navbar';
import { ResilientImage } from './ResilientImage';
import { RevealOnScroll } from './RevealOnScroll';

interface HeroSectionProps {
  videosConfig: HomepageVideosConfig;
  onNavigate: (section: SectionId) => void;
  onRequestQuote: (productTitle?: string) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  videosConfig,
  onNavigate,
  onRequestQuote,
}) => {
  const heroVideoRef = useRef<HTMLVideoElement | null>(null);
  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(true);
  const [videoFailed, setVideoFailed] = useState(false);

  const heroVideoUrl = videosConfig.heroVideoUrl || DEFAULT_HOMEPAGE_VIDEOS.heroVideoUrl;
  const heroPosterUrl = videosConfig.heroPosterUrl || DEFAULT_HOMEPAGE_VIDEOS.heroPosterUrl;
  const heroTitle = videosConfig.heroTitle || DEFAULT_HOMEPAGE_VIDEOS.heroTitle;

  useEffect(() => {
    setVideoFailed(false);
    setIsPlaying(true);
    const el = heroVideoRef.current;
    if (el) {
      el.muted = true;
      setIsMuted(true);
      el.play().catch(() => {
        setIsPlaying(false);
      });
    }
  }, [heroVideoUrl]);

  const handleToggleMute = () => {
    const el = heroVideoRef.current;
    if (!el) return;
    const nextMuted = !isMuted;
    el.muted = nextMuted;
    setIsMuted(nextMuted);
    if (!nextMuted && el.paused) {
      el.play().catch(() => {});
      setIsPlaying(true);
    }
  };

  const handleTogglePlay = () => {
    const el = heroVideoRef.current;
    if (!el) return;
    if (el.paused) {
      el.play().catch(() => {});
      setIsPlaying(true);
    } else {
      el.pause();
      setIsPlaying(false);
    }
  };

  return (
    <section id="home" className="relative overflow-hidden">
      {/* Main Hero Area with Embedded Real Video #1 */}
      <div className="relative min-h-[82vh] flex items-center justify-center pt-20 pb-12 sm:pt-20 sm:pb-16 px-4 border-b border-amber-500/25">
        {/* Background Video #1 Layer with luxury gold vignette */}
        <div className="absolute inset-0 z-0 bg-[#050505]">
          {!videoFailed ? (
            <video
              ref={heroVideoRef}
              key={heroVideoUrl}
              src={heroVideoUrl}
              poster={heroPosterUrl}
              autoPlay
              muted={isMuted}
              loop
              playsInline
              preload="metadata"
              data-testid="hero-main-video"
              aria-label={heroTitle}
              onPlay={() => setIsPlaying(true)}
              onPause={() => setIsPlaying(false)}
              onError={() => setVideoFailed(true)}
              className="w-full h-full object-cover brightness-[0.42] contrast-115 scale-[1.01]"
            />
          ) : (
            <ResilientImage
              src={heroPosterUrl}
              alt="واجهة كلادينج فاخرة لشركة مهندس محمود شعبان للدعاية والإعلان"
              loading="eager"
              className="w-full h-full object-cover brightness-[0.38] contrast-125"
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-[#050505] via-black/55 to-[#050505]/85 pointer-events-none" />
          <div className="absolute inset-3 sm:inset-6 rounded-3xl border border-amber-500/25 pointer-events-none" />
        </div>

        {/* Floating Manual Controls for Hero Video #1 (Top-left inside fold) */}
        {!videoFailed && (
          <div className="absolute top-3 left-3 sm:top-5 sm:left-6 z-20 flex items-center gap-1.5 sm:gap-2 bg-zinc-950/85 border border-amber-500/35 backdrop-blur-md px-2.5 py-1.5 sm:px-3 sm:py-2 rounded-xl shadow-xl">
            <button
              type="button"
              onClick={handleTogglePlay}
              aria-label={isPlaying ? 'إيقاف الفيديو الرئيسي مؤقتاً' : 'تشغيل الفيديو الرئيسي'}
              className="px-2.5 py-1.5 rounded-lg bg-zinc-900 hover:bg-amber-500 text-amber-300 hover:text-black text-xs font-bold flex items-center gap-1.5 transition cursor-pointer"
            >
              {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>{isPlaying ? 'إيقاف' : 'تشغيل'}</span>
            </button>
            <button
              type="button"
              onClick={handleToggleMute}
              aria-label={isMuted ? 'تشغيل صوت الفيديو الرئيسي' : 'كتم صوت الفيديو الرئيسي'}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition cursor-pointer ${
                isMuted
                  ? 'bg-zinc-900 hover:bg-amber-500 text-amber-300 hover:text-black'
                  : 'bg-amber-500 text-black'
              }`}
            >
              {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
              <span>{isMuted ? 'تشغيل الصوت' : 'كتم الصوت'}</span>
            </button>
          </div>
        )}

        <div className="relative z-10 max-w-5xl mx-auto text-center w-full pb-4 sm:pb-6">
          {/* Welcome & Islamic Remembrance Box (Shown inside Intro & Hero) */}
          <div className="spectrum-border-frame p-[1.5px] rounded-2xl mb-6 max-w-3xl mx-auto shadow-[0_0_38px_rgba(212,175,55,0.28)]">
            <div className="bg-zinc-950/90 backdrop-blur-xl rounded-[15px] px-5 py-4 sm:px-8 sm:py-5">
              <h2 className="text-lg sm:text-2xl md:text-3xl font-black mb-1.5 noor-gold-text">
                مهندس محمود شعبان للدعاية والإعلان يرحب بكم
              </h2>
              <p className="text-base sm:text-xl font-bold mb-1 noor-cyan-text">
                صلى علي النبي صلى الله عليه وسلم
              </p>
              <p className="text-xs sm:text-base font-semibold text-gray-200">
                سبحان الله وبحمده سبحان الله العظيم
              </p>
            </div>
          </div>

          <p className="text-base sm:text-xl font-black text-amber-300 tracking-wide mb-2.5">
            نصنع الإضاءة التي تصنع الفرق
          </p>

          <h1
            className="text-3xl sm:text-5xl lg:text-[3.35rem] font-black text-white tracking-tight mb-4 leading-[1.28] max-w-5xl mx-auto"
            style={{ textWrap: 'balance' }}
          >
            من التصميم إلى التنفيذ — <span className="gold-gradient-text">إبداع لا حدود له</span>
          </h1>

          <p className="text-sm sm:text-lg text-gray-200 font-normal max-w-3xl mx-auto mb-7 leading-relaxed">
            نبتكر ونصنّع الحروف المضيئة LED والأكريليك والستانلس والمرايا اللانهائية والسوفت والدروب شادو وواجهات الكلادينج الفاخرة في بني مزار والمنيا وكافة محافظات مصر بأعلى معايير الدقة الهندسية.
          </p>

          {/* Primary Commercial CTAs */}
          <div className="flex flex-wrap justify-center gap-3 sm:gap-4 mb-3.5">
            <button
              type="button"
              onClick={() => onRequestQuote('تجهيز واجهة أو يافطة متكاملة حسب المقاس')}
              className="px-7 py-3.5 bg-gradient-to-r from-amber-600 via-amber-500 to-yellow-500 text-black font-black text-sm sm:text-base rounded-xl shadow-[0_0_28px_rgba(212,175,55,0.45)] hover:brightness-110 transition flex items-center gap-2 whitespace-nowrap cursor-pointer"
            >
              <Sparkles className="w-5 h-5" />
              <span>اطلب السعر الآن</span>
            </button>

            <a
              href={buildWhatsAppUrl(
                'مرحباً مهندس محمود شعبان، أود طلب السعر والاستفسار عن تصنيع الحروف والواجهات حسب المقاس المطلوب'
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="px-7 py-3.5 bg-green-600 hover:bg-green-500 text-white font-black text-sm sm:text-base rounded-xl shadow-[0_0_24px_rgba(34,197,94,0.38)] transition flex items-center gap-2 whitespace-nowrap"
            >
              <MessageSquare className="w-5 h-5" />
              <span>تواصل معنا عبر واتساب</span>
            </a>
          </div>

          {/* Secondary Section Navigation Links */}
          <div className="grid grid-cols-2 sm:flex sm:flex-wrap justify-center gap-2 sm:gap-3 max-w-md sm:max-w-none mx-auto">
            <button
              type="button"
              onClick={() => onNavigate('letters-gallery')}
              className="px-3 py-2.5 sm:px-4 bg-zinc-900/90 hover:bg-zinc-800 text-amber-300 font-bold text-xs sm:text-sm rounded-xl border border-amber-500/40 backdrop-blur-md transition flex items-center justify-center gap-1.5 sm:gap-2 whitespace-nowrap cursor-pointer"
            >
              <Layers className="w-4 h-4 text-amber-400 shrink-0" />
              <span>عالم الحروف (27 نوعاً)</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('manufacturing-video')}
              className="px-3 py-2.5 sm:px-4 bg-zinc-900/90 hover:bg-zinc-800 text-white font-bold text-xs sm:text-sm rounded-xl border border-amber-500/35 backdrop-blur-md transition flex items-center justify-center gap-1.5 sm:gap-2 whitespace-nowrap cursor-pointer"
            >
              <Film className="w-4 h-4 text-amber-400 shrink-0" />
              <span>فيديو التصنيع</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('gallery')}
              className="px-3 py-2.5 sm:px-4 bg-zinc-900/90 hover:bg-zinc-800 text-white font-bold text-xs sm:text-sm rounded-xl border border-amber-500/35 backdrop-blur-md transition flex items-center justify-center gap-1.5 sm:gap-2 whitespace-nowrap cursor-pointer"
            >
              <Eye className="w-4 h-4 text-amber-400 shrink-0" />
              <span>معرض الأعمال</span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="px-3 py-2.5 sm:px-4 bg-zinc-900/90 hover:bg-zinc-800 text-white font-bold text-xs sm:text-sm rounded-xl border border-amber-500/35 backdrop-blur-md transition flex items-center justify-center gap-1.5 sm:gap-2 whitespace-nowrap cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
              <span>الخدمات (15 قسماً)</span>
            </button>
          </div>

          {/* Stats Strip */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-5 mt-10 pt-7 border-t border-zinc-800/80">
            <div className="p-5 rounded-2xl bg-zinc-950/75 border border-amber-500/25 backdrop-blur-md">
              <span className="text-3xl md:text-4xl font-black gold-gradient-text tabular-nums block mb-1">
                27+
              </span>
              <span className="text-xs sm:text-sm text-gray-300">نوع حروف 3D وانفينيتي</span>
            </div>
            <div className="p-5 rounded-2xl bg-zinc-950/75 border border-amber-500/25 backdrop-blur-md">
              <span className="text-3xl md:text-4xl font-black gold-gradient-text tabular-nums block mb-1">
                100%
              </span>
              <span className="text-xs sm:text-sm text-gray-300">خامات معتمدة وضمان</span>
            </div>
            <div className="p-5 rounded-2xl bg-zinc-950/75 border border-amber-500/25 backdrop-blur-md">
              <span className="text-3xl md:text-4xl font-black gold-gradient-text tabular-nums block mb-1">
                500+
              </span>
              <span className="text-xs sm:text-sm text-gray-300">مشروع منفذ بنجاح</span>
            </div>
            <div className="p-5 rounded-2xl bg-zinc-950/75 border border-amber-500/25 backdrop-blur-md">
              <span className="text-3xl md:text-4xl font-black gold-gradient-text tabular-nums block mb-1">
                15
              </span>
              <span className="text-xs sm:text-sm text-gray-300">قسماً متخصصاً بالدعاية</span>
            </div>
          </div>
        </div>
      </div>

      {/* Why Choose Us Strip */}
      <div className="py-16 bg-gradient-to-b from-black via-zinc-950 to-black border-b border-amber-500/15">
        <RevealOnScroll className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <span className="text-amber-400 font-bold text-sm mb-2 block">
              المعايير الهندسية والتميز
            </span>
            <h2 className="text-2xl sm:text-4xl font-black text-white">
              لماذا تختار مؤسسة <span className="gold-gradient-text">مهندس محمود شعبان</span>؟
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-7 rounded-2xl bg-zinc-900/70 border border-amber-500/25 luxury-gold-frame">
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 mb-5">
                <ShieldCheck className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">خبرة ودقة هندسية</h3>
              <p className="text-gray-300 text-sm leading-relaxed">
                نعتمد على أحدث التقنيات الهندسية وأجود الخامات المستوردة لضمان بقاء واجهتك مبهرة لعقود دون تأثر بالعوامل الجوية.
              </p>
            </div>

            <div className="p-7 rounded-2xl bg-zinc-900/70 border border-amber-500/25 luxury-gold-frame">
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 mb-5">
                <Zap className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">تصاميم وإضاءة سينمائية</h3>
              <p className="text-gray-300 text-sm leading-relaxed">
                نبتعد تماماً عن التصاميم التقليدية؛ كل مشروع نصممه يجمع بين فخامة المعدن وبريق الإضاءة المتطورة.
              </p>
            </div>

            <div className="p-7 rounded-2xl bg-zinc-900/70 border border-amber-500/25 luxury-gold-frame">
              <div className="w-12 h-12 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 mb-5">
                <Clock className="w-7 h-7" />
              </div>
              <h3 className="text-xl font-bold text-white mb-2">التزام صارم بالمواعيد</h3>
              <p className="text-gray-300 text-sm leading-relaxed">
                نحترم وقت عملائنا ونلتزم بتسليم المشاريع في المواعيد المحددة بدقة تامة مع إشراف هندسي مباشر.
              </p>
            </div>
          </div>
        </RevealOnScroll>
      </div>
    </section>
  );
};
