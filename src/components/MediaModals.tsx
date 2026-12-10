import React, { useEffect, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Film,
  MessageSquare,
  Play,
  RotateCcw,
  X,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import type { VideoClip, VideoItem } from '../data/catalog';
import { buildWhatsAppUrl } from '../utils/filters';
import { ResilientImage } from './ResilientImage';

interface MediaModalsProps {
  modalImage: { src: string; title: string } | null;
  activeVideo: VideoItem | null;
  onCloseImage: () => void;
  onCloseVideo: () => void;
  onRequestQuote: (productTitle: string) => void;
}

export const MediaModals: React.FC<MediaModalsProps> = ({
  modalImage,
  activeVideo,
  onCloseImage,
  onCloseVideo,
  onRequestQuote,
}) => {
  const [videoFailed, setVideoFailed] = useState(false);
  const [activeClipIndex, setActiveClipIndex] = useState(0);
  const [retrySeed, setRetrySeed] = useState(0);
  const [imageZoomed, setImageZoomed] = useState(false);

  const playlist: VideoClip[] = activeVideo
    ? activeVideo.clips && activeVideo.clips.length > 0
      ? activeVideo.clips
      : [
          {
            id: `single-${activeVideo.id}`,
            title: activeVideo.title,
            style: activeVideo.style,
            duration: activeVideo.duration,
            videoUrl: activeVideo.videoUrl,
            thumbnail: activeVideo.thumbnail,
          },
        ]
    : [];

  const safeIndex =
    playlist.length > 0 ? Math.min(Math.max(activeClipIndex, 0), playlist.length - 1) : 0;
  const currentClip = playlist[safeIndex];

  useEffect(() => {
    setImageZoomed(false);
  }, [modalImage]);

  useEffect(() => {
    setVideoFailed(false);
    setRetrySeed(0);
    setActiveClipIndex(activeVideo?.initialClipIndex ?? 0);
  }, [activeVideo]);

  useEffect(() => {
    setVideoFailed(false);
  }, [safeIndex, retrySeed]);

  useEffect(() => {
    if (!modalImage && !activeVideo) {
      return;
    }
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onCloseImage();
        onCloseVideo();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [modalImage, activeVideo, onCloseImage, onCloseVideo]);

  return (
    <>
      {modalImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`معاينة ${modalImage.title}`}
          onClick={onCloseImage}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-xl flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-5xl w-full bg-zinc-950 border border-amber-500/40 rounded-2xl overflow-hidden shadow-2xl"
          >
            <div className="absolute top-3 left-3 z-10 flex items-center gap-2">
              <button
                type="button"
                onClick={() => setImageZoomed((prev) => !prev)}
                aria-label={imageZoomed ? 'إعادة الحجم الطبيعي' : 'تكبير الصورة'}
                className="w-11 h-11 bg-zinc-900/90 text-amber-400 rounded-xl hover:bg-amber-500 hover:text-black border border-amber-500/30 flex items-center justify-center transition cursor-pointer"
              >
                {imageZoomed ? <ZoomOut className="w-5 h-5" /> : <ZoomIn className="w-5 h-5" />}
              </button>
              <button
                type="button"
                onClick={onCloseImage}
                aria-label="إغلاق المعاينة"
                className="w-11 h-11 bg-zinc-900/90 text-amber-400 rounded-xl hover:bg-amber-500 hover:text-black border border-amber-500/30 flex items-center justify-center transition cursor-pointer"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="max-h-[78vh] overflow-auto bg-black flex items-center justify-center p-2">
              <ResilientImage
                src={modalImage.src}
                alt={modalImage.title}
                fallbackTitle={modalImage.title}
                className={`object-contain transition-transform duration-300 ${
                  imageZoomed ? 'scale-125 sm:scale-150 cursor-zoom-out' : 'max-w-full max-h-[75vh] cursor-zoom-in'
                }`}
              />
            </div>
            <div className="p-4 flex flex-wrap items-center justify-between gap-4 border-t border-zinc-800">
              <h3 className="text-base sm:text-lg font-bold text-white">{modalImage.title}</h3>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    const title = modalImage.title;
                    onCloseImage();
                    onRequestQuote(title);
                  }}
                  className="px-4 py-2 bg-amber-500 text-black text-xs font-extrabold rounded-xl hover:brightness-110 transition whitespace-nowrap shrink-0 cursor-pointer"
                >
                  اطلب السعر الآن
                </button>
                <a
                  href={buildWhatsAppUrl(`مرحباً مهندس محمود، أستفسر عن السعر والتنفيذ لـ: ${modalImage.title}`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2 bg-green-600 hover:bg-green-500 text-white text-xs font-extrabold rounded-xl transition whitespace-nowrap shrink-0 flex items-center gap-1.5"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>واتساب</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeVideo && currentClip && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`تشغيل عرض ${activeVideo.title}`}
          onClick={onCloseVideo}
          className="fixed inset-0 z-50 bg-black/95 backdrop-blur-xl flex items-center justify-center p-3 sm:p-4 overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-5xl w-full bg-zinc-950 border border-amber-500/40 rounded-2xl overflow-hidden shadow-2xl my-auto"
          >
            <button
              type="button"
              onClick={onCloseVideo}
              aria-label="إغلاق عرض الفيديو"
              className="absolute top-3 left-3 z-20 w-11 h-11 bg-zinc-950/90 text-amber-400 rounded-xl hover:bg-amber-500 hover:text-black border border-amber-500/30 flex items-center justify-center transition cursor-pointer"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="relative aspect-video bg-black flex items-center justify-center overflow-hidden">
              {!videoFailed ? (
                <video
                  key={`${currentClip.videoUrl}-${retrySeed}`}
                  src={currentClip.videoUrl}
                  poster={currentClip.thumbnail}
                  controls
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="auto"
                  onError={() => setVideoFailed(true)}
                  className="w-full h-full object-cover"
                />
              ) : (
                <div className="relative w-full h-full flex flex-col items-center justify-center bg-zinc-950 p-6 text-center">
                  <ResilientImage
                    src={currentClip.thumbnail}
                    alt={currentClip.title}
                    fallbackTitle={currentClip.title}
                    className="absolute inset-0 w-full h-full object-cover opacity-30"
                  />
                  <div className="relative z-10 max-w-md space-y-3">
                    <p className="text-base font-bold text-white">
                      تعذر تحميل بث الفيديو حالياً بسبب الاتصال
                    </p>
                    <p className="text-xs text-gray-300">
                      اضغط إعادة المحاولة أو اختر مقطعاً آخر من القائمة بالأسفل.
                    </p>
                    <button
                      type="button"
                      onClick={() => setRetrySeed((prev) => prev + 1)}
                      className="px-4 py-2 bg-amber-500 text-black text-xs font-extrabold rounded-xl inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <RotateCcw className="w-4 h-4" />
                      <span>إعادة تشغيل الفيديو</span>
                    </button>
                  </div>
                </div>
              )}

              {playlist.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="الفيديو السابق"
                    onClick={() =>
                      setActiveClipIndex((safeIndex - 1 + playlist.length) % playlist.length)
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-xl bg-black/75 hover:bg-amber-500 text-white hover:text-black border border-amber-500/30 flex items-center justify-center transition cursor-pointer"
                  >
                    <ChevronRight className="w-5 h-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="الفيديو التالي"
                    onClick={() => setActiveClipIndex((safeIndex + 1) % playlist.length)}
                    className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 rounded-xl bg-black/75 hover:bg-amber-500 text-white hover:text-black border border-amber-500/30 flex items-center justify-center transition cursor-pointer"
                  >
                    <ChevronLeft className="w-5 h-5" />
                  </button>
                </>
              )}
            </div>

            <div className="p-5 sm:p-6 space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs font-bold text-amber-400 mb-1">
                    <span>{activeVideo.category}</span>
                    <span aria-hidden="true">·</span>
                    <span>{currentClip.style}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{currentClip.duration}</span>
                    {playlist.length > 1 && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="tabular-nums">
                          مقطع {safeIndex + 1} من {playlist.length}
                        </span>
                      </>
                    )}
                  </div>
                  <h3 className="text-lg sm:text-2xl font-bold text-white">{currentClip.title}</h3>
                  <p className="text-gray-400 text-xs sm:text-sm mt-1">
                    {activeVideo.title} — مؤسسة مهندس محمود شعبان للدعاية والإعلان والتكنولوجيا
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      const title = activeVideo.title;
                      onCloseVideo();
                      onRequestQuote(title);
                    }}
                    className="px-5 py-2.5 bg-amber-500 text-black text-sm font-extrabold rounded-xl hover:brightness-110 transition whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    اطلب السعر الآن
                  </button>
                  <a
                    href={buildWhatsAppUrl(
                      `مرحباً مهندس محمود، أود طلب معرفة السعر والتنفيذ مثل عرض: ${activeVideo.title} (${currentClip.title})`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2.5 bg-green-600 hover:bg-green-500 text-white text-sm font-extrabold rounded-xl transition whitespace-nowrap shrink-0 flex items-center gap-2"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>تواصل عبر واتساب</span>
                  </a>
                </div>
              </div>

              {playlist.length > 1 && (
                <div className="pt-4 border-t border-zinc-800">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs sm:text-sm font-bold text-amber-400 flex items-center gap-1.5">
                      <Film className="w-4 h-4" />
                      <span>قائمة الفيديوهات الواقعية المتاحة ({playlist.length} مقاطع)</span>
                    </span>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 max-h-44 overflow-y-auto pr-1">
                    {playlist.map((clip, idx) => {
                      const isCurrent = idx === safeIndex;
                      return (
                        <button
                          key={`${clip.id}-${idx}`}
                          type="button"
                          onClick={() => setActiveClipIndex(idx)}
                          className={`flex items-center gap-2.5 p-2 rounded-xl border text-right transition cursor-pointer ${
                            isCurrent
                              ? 'bg-amber-500/15 border-amber-400 text-white shadow-[0_0_14px_rgba(212,175,55,0.2)]'
                              : 'bg-zinc-900/80 border-zinc-800 text-gray-300 hover:border-amber-500/40 hover:bg-zinc-900'
                          }`}
                        >
                          <div className="relative w-16 h-11 rounded-lg overflow-hidden bg-black shrink-0">
                            <ResilientImage
                              src={clip.thumbnail}
                              alt={clip.title}
                              fallbackTitle={clip.title}
                              className="w-full h-full object-cover"
                            />
                            <div className="absolute inset-0 bg-black/35 flex items-center justify-center">
                              <Play className="w-3.5 h-3.5 text-amber-400 fill-current" />
                            </div>
                          </div>
                          <div className="min-w-0 flex-1">
                            <span className="text-[10px] font-bold text-amber-400 block truncate">
                              {clip.style} · {clip.duration}
                            </span>
                            <span className="text-xs font-bold text-white block truncate">
                              {clip.title}
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};
