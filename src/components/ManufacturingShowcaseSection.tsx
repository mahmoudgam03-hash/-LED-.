import React, { useEffect, useRef, useState } from 'react';
import {
  Expand,
  Film,
  MessageSquare,
  Pause,
  Play,
  RotateCcw,
  Sparkles,
  Volume2,
  VolumeX,
} from 'lucide-react';
import {
  CRAFT_SHOWCASE_ITEMS,
  DEFAULT_HOMEPAGE_VIDEOS,
  type HomepageVideosConfig,
  type VideoItem,
} from '../data/catalog';
import { buildWhatsAppUrl } from '../utils/filters';
import { ResilientImage } from './ResilientImage';
import { RevealOnScroll } from './RevealOnScroll';

interface ManufacturingShowcaseSectionProps {
  videosConfig: HomepageVideosConfig;
  onOpenImage: (src: string, title: string) => void;
  onPlayVideo: (video: VideoItem) => void;
  onRequestQuote: (productTitle: string) => void;
}

export const ManufacturingShowcaseSection: React.FC<ManufacturingShowcaseSectionProps> = ({
  videosConfig,
  onOpenImage,
  onPlayVideo,
  onRequestQuote,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  const [shouldLoadVideo, setShouldLoadVideo] = useState<boolean>(() => {
    return typeof IntersectionObserver === 'undefined';
  });
  const [activeStageIdx, setActiveStageIdx] = useState(0);
  const [isMuted, setIsMuted] = useState(true);
  const [isPlaying, setIsPlaying] = useState(true);
  const [videoError, setVideoError] = useState(false);

  const stages =
    videosConfig.manufacturingStages.length > 0
      ? videosConfig.manufacturingStages
      : DEFAULT_HOMEPAGE_VIDEOS.manufacturingStages;

  const safeIdx = Math.min(Math.max(activeStageIdx, 0), stages.length - 1);
  const currentStage = stages[safeIdx];
  const activeVideoUrl =
    safeIdx === 0 && videosConfig.manufacturingVideoUrl
      ? videosConfig.manufacturingVideoUrl
      : currentStage.videoUrl;
  const activePosterUrl =
    safeIdx === 0 && videosConfig.manufacturingPosterUrl
      ? videosConfig.manufacturingPosterUrl
      : currentStage.posterUrl;

  // Lazy load Video #2 when the showcase scrolls near viewport
  useEffect(() => {
    const el = containerRef.current;
    if (!el || shouldLoadVideo || typeof IntersectionObserver === 'undefined') {
      setShouldLoadVideo(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setShouldLoadVideo(true);
            observer.disconnect();
            break;
          }
        }
      },
      { rootMargin: '250px 0px', threshold: 0.01 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [shouldLoadVideo]);

  useEffect(() => {
    setVideoError(false);
    if (shouldLoadVideo && videoRef.current) {
      videoRef.current.muted = isMuted;
      videoRef.current.play().catch(() => {
        setIsPlaying(false);
      });
    }
  }, [shouldLoadVideo, activeVideoUrl, isMuted]);

  const handleToggleMute = () => {
    const el = videoRef.current;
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
    const el = videoRef.current;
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
    <section
      id="manufacturing-video"
      className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-b border-zinc-900"
    >
      <RevealOnScroll>
        <div className="text-center mb-10">
          <span className="text-amber-400 font-bold text-sm mb-2 block">
            رحلة التصنيع والتركيب الميداني بالصوت والصورة
          </span>
          <h2 className="text-3xl md:text-5xl font-black text-white mb-4">
            خط إنتاج وتصنيع <span className="gold-gradient-text">الحروف والواجهات</span>
          </h2>
          <p className="text-gray-300 max-w-3xl mx-auto text-sm sm:text-base">
            {videosConfig.manufacturingTitle || DEFAULT_HOMEPAGE_VIDEOS.manufacturingTitle} — من قص المعادن بالليزر وتشكيل الأكريليك وتوزيع الليد وحتى التثبيت النهائي على واجهات المحلات.
          </p>
        </div>

        {/* Main Lazy-Loaded Manufacturing Video #2 Container */}
        <div
          ref={containerRef}
          className="rounded-3xl bg-zinc-950 p-3 sm:p-5 luxury-gold-frame mb-14"
        >
          <div className="relative aspect-video rounded-2xl overflow-hidden bg-black border border-amber-500/30">
            {!videoError ? (
              <video
                ref={videoRef}
                key={shouldLoadVideo ? activeVideoUrl : 'pending'}
                src={shouldLoadVideo ? activeVideoUrl : undefined}
                poster={activePosterUrl}
                autoPlay={shouldLoadVideo}
                muted={isMuted}
                loop
                playsInline
                preload={shouldLoadVideo ? 'metadata' : 'none'}
                data-testid="manufacturing-main-video"
                data-loaded={shouldLoadVideo ? 'true' : 'false'}
                aria-label={currentStage.title}
                onPlay={() => setIsPlaying(true)}
                onPause={() => setIsPlaying(false)}
                onError={() => setVideoError(true)}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="relative w-full h-full flex flex-col items-center justify-center p-6 text-center bg-zinc-950">
                <ResilientImage
                  src={activePosterUrl}
                  alt={currentStage.title}
                  className="absolute inset-0 w-full h-full object-cover opacity-35"
                />
                <div className="relative z-10 max-w-md space-y-3">
                  <p className="text-sm sm:text-base font-bold text-white">
                    تعذر تحميل بث مرحلة التصنيع حالياً
                  </p>
                  <button
                    type="button"
                    onClick={() => setVideoError(false)}
                    className="px-4 py-2 bg-amber-500 text-black text-xs font-extrabold rounded-xl inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <RotateCcw className="w-4 h-4" />
                    <span>إعادة المحاولة</span>
                  </button>
                </div>
              </div>
            )}

            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-transparent to-black/30 pointer-events-none" />

            {/* Top Info Caption */}
            <div className="absolute top-2.5 right-2.5 sm:top-5 sm:right-5 max-w-[54%] sm:max-w-md px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-xl bg-black/80 border border-amber-500/35 backdrop-blur-md">
              <span className="text-[10px] sm:text-[11px] font-bold text-amber-400 block truncate">
                مرحلة {safeIdx + 1} من {stages.length} · {currentStage.label}
              </span>
              <p className="text-xs sm:text-sm font-extrabold text-white truncate">
                {currentStage.title}
              </p>
            </div>

            {/* Top-Left Playback & Audio Controls */}
            {!videoError && (
              <div className="absolute top-2.5 left-2.5 sm:top-5 sm:left-5 flex items-center gap-1.5 sm:gap-2 bg-zinc-950/85 border border-amber-500/35 backdrop-blur-md px-2 py-1.5 sm:px-3 sm:py-2 rounded-xl">
                <button
                  type="button"
                  onClick={handleTogglePlay}
                  aria-label={isPlaying ? 'إيقاف فيديو التصنيع مؤقتاً' : 'تشغيل فيديو التصنيع'}
                  className="px-2 py-1 sm:px-2.5 sm:py-1.5 rounded-lg bg-zinc-900 hover:bg-amber-500 text-amber-300 hover:text-black text-[11px] sm:text-xs font-bold flex items-center gap-1 transition cursor-pointer"
                >
                  {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  <span>{isPlaying ? 'إيقاف' : 'تشغيل'}</span>
                </button>
                <button
                  type="button"
                  onClick={handleToggleMute}
                  aria-label={isMuted ? 'تشغيل صوت فيديو التصنيع' : 'كتم صوت فيديو التصنيع'}
                  className={`px-2 py-1 sm:px-2.5 sm:py-1.5 rounded-lg text-[11px] sm:text-xs font-bold flex items-center gap-1 transition cursor-pointer ${
                    isMuted
                      ? 'bg-zinc-900 hover:bg-amber-500 text-amber-300 hover:text-black'
                      : 'bg-amber-500 text-black'
                  }`}
                >
                  {isMuted ? (
                    <VolumeX className="w-3.5 h-3.5" />
                  ) : (
                    <Volume2 className="w-3.5 h-3.5" />
                  )}
                  <span className="hidden sm:inline">{isMuted ? 'تشغيل الصوت' : 'كتم الصوت'}</span>
                </button>
              </div>
            )}
          </div>

          {/* 4-Stage Process Tabs + Direct Quote CTA */}
          <div className="mt-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4 pt-2">
            <div
              role="group"
              aria-label="مراحل التصنيع والتركيب بالفيديو"
              className="flex flex-wrap gap-2"
            >
              {stages.map((stage, idx) => {
                const active = idx === safeIdx;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    onClick={() => {
                      setShouldLoadVideo(true);
                      setActiveStageIdx(idx);
                    }}
                    className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-bold flex items-center gap-2 transition cursor-pointer ${
                      active
                        ? 'bg-amber-500 text-black shadow-[0_0_18px_rgba(212,175,55,0.45)]'
                        : 'bg-zinc-900 text-gray-300 hover:bg-zinc-800 border border-zinc-800'
                    }`}
                  >
                    <Film className="w-4 h-4 shrink-0" />
                    <span>{stage.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => onRequestQuote(currentStage.title)}
                className="px-5 py-2.5 bg-gradient-to-r from-amber-600 to-yellow-500 text-black font-black text-xs sm:text-sm rounded-xl hover:brightness-110 transition inline-flex items-center gap-1.5 cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                <span>اطلب السعر الآن</span>
              </button>
              <a
                href={buildWhatsAppUrl(
                  `مرحباً مهندس محمود شعبان، شاهدت فيديو (${currentStage.label}) وأرغب بالاستفسار عن التنفيذ والسعر`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 bg-green-600 hover:bg-green-500 text-white font-bold text-xs sm:text-sm rounded-xl transition inline-flex items-center gap-1.5"
              >
                <MessageSquare className="w-4 h-4" />
                <span>واتساب مباشر</span>
              </a>
            </div>
          </div>
        </div>

        {/* Dedicated Craft & Materials Showcase Grid: تصنيع الحروف، تركيب اليفط، واجهات المحلات، أكريليك، مرايا، ستانلس، سوفت، دروب شادو، LED & 3D */}
        <div className="text-center mb-10">
          <span className="text-amber-400 font-bold text-sm mb-2 block">
            تخصصات التصنيع والخامات المعتمدة
          </span>
          <h3 className="text-2xl sm:text-4xl font-black text-white mb-3">
            خامات <span className="gold-gradient-text">التصنيع الفاخر</span> وتجهيز الواجهات
          </h3>
          <p className="text-gray-300 max-w-2xl mx-auto text-sm">
            اختر نوع الخامة أو الحرف المناسب لمشروعك لطلب التسعير المخصص حسب المقاس والتصميم المطلوب.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {CRAFT_SHOWCASE_ITEMS.map((item) => (
            <article
              key={item.id}
              className="group rounded-2xl bg-zinc-950 border border-amber-500/25 overflow-hidden shadow-xl hover:border-amber-400 transition duration-300 flex flex-col justify-between"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-black">
                <ResilientImage
                  src={item.image}
                  alt={item.title}
                  fallbackTitle={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/25 to-transparent pointer-events-none" />
                <button
                  type="button"
                  aria-label={`تكبير صورة ${item.title}`}
                  onClick={() => onOpenImage(item.image, item.title)}
                  className="absolute top-3 left-3 w-10 h-10 rounded-xl bg-black/80 hover:bg-amber-500 text-amber-300 hover:text-black border border-amber-500/35 flex items-center justify-center transition cursor-pointer"
                >
                  <Expand className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  aria-label={`تشغيل فيديو ${item.title}`}
                  onClick={() =>
                    onPlayVideo({
                      id: 900,
                      title: item.title,
                      duration: item.videoClip.duration,
                      thumbnail: item.videoClip.thumbnail,
                      videoUrl: item.videoClip.videoUrl,
                      category: item.tag,
                      style: item.videoClip.style,
                      description: item.desc,
                      clips: [item.videoClip],
                      initialClipIndex: 0,
                    })
                  }
                  className="absolute bottom-3 left-3 w-11 h-11 rounded-xl bg-black/80 hover:bg-amber-500 text-amber-400 hover:text-black border border-amber-500/40 flex items-center justify-center transition cursor-pointer"
                >
                  <Play className="w-5 h-5 fill-current" />
                </button>
              </div>

              <div className="p-6 flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-xs font-bold text-amber-400 block mb-1.5">{item.tag}</span>
                  <h4 className="text-lg font-extrabold text-white mb-2 group-hover:text-amber-300 transition-colors">
                    {item.title}
                  </h4>
                  <p className="text-gray-300 text-sm leading-relaxed mb-5">{item.desc}</p>
                </div>

                <div className="pt-4 border-t border-zinc-800 flex items-center justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => onRequestQuote(item.quoteProduct)}
                    className="flex-1 py-2.5 px-3 bg-gradient-to-r from-amber-600 to-yellow-500 text-black font-extrabold text-xs rounded-xl hover:brightness-110 transition text-center cursor-pointer"
                  >
                    اطلب السعر الآن
                  </button>
                  <a
                    href={buildWhatsAppUrl(
                      `مرحباً مهندس محمود شعبان، أستفسر عن السعر والتنفيذ لـ: ${item.title}`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-2.5 px-3 bg-zinc-900 hover:bg-green-600 text-green-400 hover:text-white border border-green-500/35 font-bold text-xs rounded-xl transition flex items-center gap-1.5 whitespace-nowrap"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>واتساب</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </RevealOnScroll>
    </section>
  );
};
