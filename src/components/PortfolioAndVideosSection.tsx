import React, { useState } from 'react';
import { ArrowUpRight, ChevronDown, ChevronUp, Film, FolderKanban, Images, Play } from 'lucide-react';
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  IMAGE_LIBRARY,
  IMAGE_LIBRARY_CATEGORIES,
  VIDEO_CATEGORIES,
  VIDEOS,
  type VideoClip,
  type VideoItem,
} from '../data/catalog';
import { filterGallery, filterLibraryPhotos, filterVideos } from '../utils/filters';
import { ResilientImage } from './ResilientImage';
import { RevealOnScroll } from './RevealOnScroll';

interface PortfolioAndVideosSectionProps {
  selectedGalleryCategory: string;
  onSelectGalleryCategory: (category: string) => void;
  selectedVideoCategory: string;
  onSelectVideoCategory: (category: string) => void;
  onOpenImage: (imageUrl: string, title: string) => void;
  onPlayVideo: (video: VideoItem) => void;
  onRequestQuote: (productTitle: string) => void;
}

export const PortfolioAndVideosSection: React.FC<PortfolioAndVideosSectionProps> = ({
  selectedGalleryCategory,
  onSelectGalleryCategory,
  selectedVideoCategory,
  onSelectVideoCategory,
  onOpenImage,
  onPlayVideo,
  onRequestQuote,
}) => {
  const [galleryView, setGalleryView] = useState<'highlights' | 'library'>('highlights');
  const [selectedLibraryCategory, setSelectedLibraryCategory] = useState<string>('الكل');
  const [showAllLibrary, setShowAllLibrary] = useState(false);
  const [showAllVideos, setShowAllVideos] = useState(false);

  const filteredGallery = filterGallery(GALLERY_ITEMS, selectedGalleryCategory);
  const filteredLibrary = filterLibraryPhotos(IMAGE_LIBRARY, selectedLibraryCategory);
  const visibleLibrary =
    selectedLibraryCategory === 'الكل' && !showAllLibrary
      ? filteredLibrary.slice(0, 12)
      : filteredLibrary;

  const filteredVideos = filterVideos(VIDEOS, selectedVideoCategory);
  const visibleVideos =
    selectedVideoCategory === 'الكل' && !showAllVideos
      ? filteredVideos.slice(0, 9)
      : filteredVideos;

  const hallPlaylist: VideoClip[] = filteredVideos.map((v) => ({
    id: `hall-${v.id}`,
    title: v.title,
    style: v.style,
    duration: v.duration,
    videoUrl: v.videoUrl,
    thumbnail: v.thumbnail,
  }));

  return (
    <>
      {/* Portfolio Gallery & Organized 17-Category Photo Library */}
      <section
        id="gallery"
        className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-zinc-900"
      >
        <RevealOnScroll>
        <div className="text-center mb-10">
          <span className="text-amber-400 font-bold text-sm mb-2 block">
            معرض الإنجازات ومكتبة الصور الهندسية المنظمة
          </span>
          <h2 className="text-3xl md:text-5xl font-black text-white mb-4">
            معرض الأعمال <span className="gold-gradient-text">الفاخر</span>
          </h2>
          <p className="text-gray-300 max-w-2xl mx-auto text-sm sm:text-base">
            استعرض أبرز مشاريعنا المنفذة أو تصفح مكتبة الصور المصنفة حسب نوع الحرف، نظام الإضاءة، ووحدات الليد بدقة 4K.
          </p>

          {/* View Switcher: Highlights vs 17-Category Organized Library */}
          <div className="inline-flex flex-wrap justify-center gap-2 mt-7 p-1.5 rounded-2xl bg-zinc-950 border border-amber-500/25">
            <button
              type="button"
              onClick={() => setGalleryView('highlights')}
              className={`px-5 py-2.5 rounded-xl text-sm font-extrabold inline-flex items-center gap-2 transition cursor-pointer ${
                galleryView === 'highlights'
                  ? 'bg-amber-500 text-black shadow-[0_0_18px_rgba(212,175,55,0.45)]'
                  : 'text-gray-300 hover:text-amber-300'
              }`}
            >
              <Images className="w-4 h-4" />
              <span>أبرز المشاريع ({GALLERY_ITEMS.length})</span>
            </button>
            <button
              type="button"
              onClick={() => setGalleryView('library')}
              className={`px-5 py-2.5 rounded-xl text-sm font-extrabold inline-flex items-center gap-2 transition cursor-pointer ${
                galleryView === 'library'
                  ? 'bg-amber-500 text-black shadow-[0_0_18px_rgba(212,175,55,0.45)]'
                  : 'text-gray-300 hover:text-amber-300'
              }`}
            >
              <FolderKanban className="w-4 h-4" />
              <span>
                مكتبة الصور المصنفة ({IMAGE_LIBRARY_CATEGORIES.length} تصنيفاً · {IMAGE_LIBRARY.length} صورة)
              </span>
            </button>
          </div>

          {galleryView === 'highlights' ? (
            <div
              role="group"
              aria-label="تصفية معرض الأعمال"
              className="flex flex-wrap justify-center gap-2 mt-6"
            >
              {GALLERY_CATEGORIES.map((cat) => {
                const active = selectedGalleryCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => onSelectGalleryCategory(cat)}
                    className={`px-4 py-2 rounded-xl text-sm font-bold whitespace-nowrap transition duration-200 cursor-pointer ${
                      active
                        ? 'bg-amber-500 text-black shadow-[0_0_18px_rgba(212,175,55,0.45)]'
                        : 'bg-zinc-900 text-gray-300 hover:bg-zinc-800 border border-zinc-800'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>
          ) : (
            <div
              role="group"
              aria-label="تصفية مكتبة الصور المصنفة"
              className="flex flex-wrap justify-center gap-2 mt-6"
            >
              <button
                type="button"
                onClick={() => setSelectedLibraryCategory('الكل')}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition duration-200 cursor-pointer ${
                  selectedLibraryCategory === 'الكل'
                    ? 'bg-amber-500 text-black shadow-[0_0_18px_rgba(212,175,55,0.45)]'
                    : 'bg-zinc-900 text-gray-300 hover:bg-zinc-800 border border-zinc-800'
                }`}
              >
                الكل ({IMAGE_LIBRARY.length})
              </button>
              {IMAGE_LIBRARY_CATEGORIES.map((cat) => {
                const active = selectedLibraryCategory === cat.id;
                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedLibraryCategory(cat.id)}
                    className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-bold whitespace-nowrap transition duration-200 cursor-pointer ${
                      active
                        ? 'bg-amber-500 text-black shadow-[0_0_18px_rgba(212,175,55,0.45)]'
                        : 'bg-zinc-900 text-gray-300 hover:bg-zinc-800 border border-zinc-800'
                    }`}
                  >
                    {cat.arLabel} ({cat.enLabel})
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {galleryView === 'highlights' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
            {filteredGallery.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onOpenImage(item.image, item.title)}
                aria-label={`عرض صورة ${item.title} بالحجم الكامل`}
                className="group relative aspect-[4/3] w-full text-right rounded-2xl overflow-hidden border border-amber-500/20 shadow-xl hover:border-amber-400 transition duration-300 cursor-pointer bg-black block"
              >
                <ResilientImage
                  src={item.image}
                  alt={item.title}
                  fallbackTitle={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/45 to-transparent" />
                <div className="absolute bottom-0 right-0 left-0 p-5">
                  <span className="text-xs font-bold text-amber-400 block mb-1">
                    {item.category}
                  </span>
                  <h3 className="text-lg font-extrabold text-white group-hover:text-amber-300 transition-colors">
                    {item.title}
                  </h3>
                </div>
                <div className="absolute top-4 left-4 w-10 h-10 rounded-xl bg-black/70 border border-amber-500/40 flex items-center justify-center text-amber-400 opacity-0 group-hover:opacity-100 transition">
                  <ArrowUpRight className="w-5 h-5" />
                </div>
              </button>
            ))}
          </div>
        ) : (
          <>
            <p className="text-xs text-gray-400 text-center mb-6 tabular-nums">
              يتم عرض {visibleLibrary.length} من أصل {filteredLibrary.length} صورة عالية الدقة
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {visibleLibrary.map((photo) => (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => onOpenImage(photo.image, photo.title)}
                  aria-label={`عرض ${photo.title} بالحجم الكامل`}
                  className="group relative aspect-[4/3] w-full text-right rounded-2xl overflow-hidden border border-amber-500/25 shadow-xl hover:border-amber-400 transition duration-300 cursor-pointer bg-black block"
                >
                  <ResilientImage
                    src={photo.image}
                    alt={photo.title}
                    fallbackTitle={photo.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent" />
                  <div className="absolute top-3 right-3 px-2.5 py-1 rounded-lg bg-black/80 border border-amber-500/35 text-[11px] font-bold text-amber-300">
                    {photo.categoryAr}
                  </div>
                  <div className="absolute bottom-0 right-0 left-0 p-4">
                    <span className="text-[11px] font-semibold text-amber-400/90 block mb-1">
                      {photo.categoryId}
                    </span>
                    <h3 className="text-sm sm:text-base font-extrabold text-white group-hover:text-amber-300 transition-colors leading-snug">
                      {photo.title}
                    </h3>
                  </div>
                  <div className="absolute top-3 left-3 w-9 h-9 rounded-xl bg-black/75 border border-amber-500/40 flex items-center justify-center text-amber-400 opacity-0 group-hover:opacity-100 transition">
                    <ArrowUpRight className="w-4 h-4" />
                  </div>
                </button>
              ))}
            </div>

            {selectedLibraryCategory === 'الكل' && filteredLibrary.length > 12 && (
              <div className="mt-10 text-center">
                <button
                  type="button"
                  onClick={() => setShowAllLibrary((prev) => !prev)}
                  aria-expanded={showAllLibrary}
                  className="px-6 py-3 rounded-xl bg-zinc-900 hover:bg-amber-500 text-amber-400 hover:text-black border border-amber-500/40 font-extrabold text-sm inline-flex items-center gap-2 transition cursor-pointer"
                >
                  {showAllLibrary ? (
                    <>
                      <ChevronUp className="w-4 h-4" />
                      <span>عرض أبرز 12 صورة</span>
                    </>
                  ) : (
                    <>
                      <ChevronDown className="w-4 h-4" />
                      <span>عرض كل المكتبة ({filteredLibrary.length} صورة)</span>
                    </>
                  )}
                </button>
              </div>
            )}
          </>
        )}
        </RevealOnScroll>
      </section>

      {/* Video Showcase Hall */}
      <section
        id="videos"
        className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-zinc-900"
      >
        <RevealOnScroll>
        <div className="text-center mb-12">
          <span className="text-amber-400 font-bold text-sm mb-2 block">
            عروض التصنيع والتركيب الميداني الحقيقية
          </span>
          <h2 className="text-3xl md:text-5xl font-black text-white mb-4">
            قاعة <span className="gold-gradient-text">الفيديوهات الواقعية (24 فيلماً)</span>
          </h2>
          <p className="text-gray-300 max-w-2xl mx-auto text-sm sm:text-base">
            مكتبة متكاملة من اللقطات الواقعية لمراحل اللحام بالليزر، القص بالـ CNC، إضاءة النيون والـ RGB، وتشطيب الواجهات بأشكال متعددة.
          </p>

          <div
            role="group"
            aria-label="تصفية الفيديوهات حسب النوع"
            className="flex flex-wrap justify-center gap-2 mt-8"
          >
            {VIDEO_CATEGORIES.map((cat) => {
              const active = selectedVideoCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => onSelectVideoCategory(cat)}
                  className={`px-4 py-2 rounded-xl text-sm font-bold whitespace-nowrap transition duration-200 cursor-pointer ${
                    active
                      ? 'bg-amber-500 text-black shadow-[0_0_18px_rgba(212,175,55,0.45)]'
                      : 'bg-zinc-900 text-gray-300 hover:bg-zinc-800 border border-zinc-800'
                  }`}
                >
                  {cat === 'الكل' ? `جميع الفيديوهات (${VIDEOS.length})` : cat}
                </button>
              );
            })}
          </div>

          <p className="text-xs text-gray-400 mt-4 tabular-nums">
            يتم عرض {visibleVideos.length} من أصل {filteredVideos.length} فيديو واقعي
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {visibleVideos.map((vid) => {
            const clipIndex = filteredVideos.findIndex((item) => item.id === vid.id);
            return (
              <article
                key={vid.id}
                className="rounded-2xl bg-zinc-900/75 border border-amber-500/20 overflow-hidden shadow-xl hover:border-amber-500/60 transition flex flex-col justify-between"
              >
                <button
                  type="button"
                  onClick={() =>
                    onPlayVideo({
                      ...vid,
                      clips: hallPlaylist,
                      initialClipIndex: clipIndex >= 0 ? clipIndex : 0,
                    })
                  }
                  aria-label={`تشغيل فيديو ${vid.title}`}
                  className="relative h-56 w-full block overflow-hidden bg-black group cursor-pointer text-right"
                >
                  <ResilientImage
                    src={vid.thumbnail}
                    alt={vid.title}
                    fallbackTitle={vid.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                  />
                  <div className="absolute inset-0 bg-black/35 group-hover:bg-black/20 transition" />
                  <div className="absolute top-3 right-3 px-2.5 py-1 bg-black/80 border border-amber-500/35 text-amber-300 text-[11px] font-bold rounded-lg flex items-center gap-1">
                    <Film className="w-3.5 h-3.5 text-amber-400" />
                    <span>{vid.style}</span>
                  </div>
                  <div className="absolute bottom-3 left-3 px-2.5 py-1 bg-black/80 text-white text-xs font-bold rounded-lg tabular-nums">
                    {vid.duration}
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-14 h-14 rounded-2xl bg-amber-500 text-black flex items-center justify-center shadow-[0_0_30px_rgba(212,175,55,0.7)] group-hover:scale-110 transition">
                      <Play className="w-7 h-7 fill-black translate-x-0.5" />
                    </div>
                  </div>
                </button>
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center gap-2 text-xs font-semibold text-amber-400 mb-1.5">
                      <span>{vid.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{vid.duration}</span>
                    </div>
                    <h3 className="text-base sm:text-lg font-extrabold text-white mb-1.5">
                      {vid.title}
                    </h3>
                    <p className="text-gray-300 text-xs leading-relaxed mb-3">{vid.description}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        onPlayVideo({
                          ...vid,
                          clips: hallPlaylist,
                          initialClipIndex: clipIndex >= 0 ? clipIndex : 0,
                        })
                      }
                      className="flex-1 py-2 px-3 rounded-xl bg-zinc-950 hover:bg-amber-500 hover:text-black border border-amber-500/30 text-amber-400 text-xs font-bold flex items-center justify-center gap-1.5 transition cursor-pointer"
                    >
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>مشاهدة الفيديو</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => onRequestQuote(vid.title)}
                      className="py-2 px-3 rounded-xl bg-amber-500 hover:brightness-110 text-black text-xs font-extrabold whitespace-nowrap transition cursor-pointer"
                    >
                      اطلب السعر
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {selectedVideoCategory === 'الكل' && filteredVideos.length > 9 && (
          <div className="mt-10 text-center">
            <button
              type="button"
              onClick={() => setShowAllVideos((prev) => !prev)}
              aria-expanded={showAllVideos}
              className="px-6 py-3 rounded-xl bg-zinc-900 hover:bg-amber-500 text-amber-400 hover:text-black border border-amber-500/40 font-extrabold text-sm inline-flex items-center gap-2 transition cursor-pointer"
            >
              {showAllVideos ? (
                <>
                  <ChevronUp className="w-4 h-4" />
                  <span>عرض أول 9 فيديوهات</span>
                </>
              ) : (
                <>
                  <ChevronDown className="w-4 h-4" />
                  <span>عرض كل الفيديوهات ({filteredVideos.length} فيديو)</span>
                </>
              )}
            </button>
          </div>
        )}
        </RevealOnScroll>
      </section>
    </>
  );
};
