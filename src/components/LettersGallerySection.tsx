import React from 'react';
import { Expand, Film, MessageSquare, Play, RotateCcw, Search } from 'lucide-react';
import { LETTER_CATEGORIES, LETTERS_GALLERY, type VideoItem } from '../data/catalog';
import { buildWhatsAppUrl, filterLetters } from '../utils/filters';
import { ResilientImage } from './ResilientImage';
import { RevealOnScroll } from './RevealOnScroll';

interface LettersGallerySectionProps {
  selectedCategory: string;
  searchQuery: string;
  onSelectCategory: (category: string) => void;
  onSearchChange: (query: string) => void;
  onResetFilters: () => void;
  onOpenImage?: (src: string, title: string) => void;
  onPlayVideo: (video: VideoItem) => void;
  onRequestQuote: (productTitle: string) => void;
}

export const LettersGallerySection: React.FC<LettersGallerySectionProps> = ({
  selectedCategory,
  searchQuery,
  onSelectCategory,
  onSearchChange,
  onResetFilters,
  onOpenImage,
  onPlayVideo,
  onRequestQuote,
}) => {
  const filteredLetters = filterLetters(LETTERS_GALLERY, selectedCategory, searchQuery);

  return (
    <section
      id="letters-gallery"
      className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-zinc-900"
    >
      <RevealOnScroll>
      <div className="text-center mb-12">
        <span className="text-amber-400 font-bold text-sm mb-2 block">
          عالم الحروف الإعلانية المتطورة
        </span>
        <h2 className="text-3xl md:text-5xl font-black text-white mb-4">
          موسوعة الحروف الإعلانية{' '}
          <span className="gold-gradient-text tabular-nums">({LETTERS_GALLERY.length} نوعاً)</span>
        </h2>
        <p className="text-gray-300 max-w-2xl mx-auto text-sm sm:text-base">
          اكتشف كافة أنواع الحروف التقليدية، المضيئة، المتحركة، وتقنيات المرايا اللانهائية Infinity Mirror المصنعة خصيصاً للدعاية والإعلان.
        </p>

        {/* Accessible Search Input */}
        <div className="max-w-xl mx-auto mt-8 mb-5">
          <label htmlFor="letters-search-input" className="sr-only">
            ابحث في موسوعة الحروف الإعلانية
          </label>
          <div className="relative">
            <Search className="w-5 h-5 text-amber-400 absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              id="letters-search-input"
              type="text"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="ابحث عن نوع الحرف، الخامة، أو نظام الإضاءة..."
              className="w-full pr-12 pl-4 py-3.5 bg-zinc-900 border border-amber-500/30 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:border-amber-400 transition text-right"
            />
          </div>
        </div>

        {/* Category Filter Buttons */}
        <div
          role="group"
          aria-label="تصفية الحروف حسب الفئة"
          className="flex flex-wrap justify-center gap-2"
        >
          {LETTER_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => onSelectCategory(cat)}
                className={`px-5 py-2 rounded-xl text-sm font-bold whitespace-nowrap transition duration-200 cursor-pointer ${
                  active
                    ? 'bg-amber-500 text-black shadow-[0_0_18px_rgba(212,175,55,0.45)]'
                    : 'bg-zinc-900 text-gray-300 hover:bg-zinc-800 border border-zinc-800'
                }`}
              >
                {cat === 'الكل' ? `جميع الأنواع (${LETTERS_GALLERY.length})` : cat}
              </button>
            );
          })}
        </div>

        <p className="text-xs text-gray-400 mt-4 tabular-nums">
          يتم عرض {filteredLetters.length} من أصل {LETTERS_GALLERY.length} نوعاً
        </p>
      </div>

      {filteredLetters.length === 0 ? (
        <div className="max-w-lg mx-auto p-10 rounded-2xl bg-zinc-900/70 border border-amber-500/20 text-center">
          <p className="text-lg font-bold text-white mb-2">لا توجد نتائج مطابقة لبحثك</p>
          <p className="text-sm text-gray-400 mb-6">
            جرّب كلمات بحث أخرى أو اعرض جميع أنواع الحروف الإعلانية الـ {LETTERS_GALLERY.length}.
          </p>
          <button
            type="button"
            onClick={onResetFilters}
            className="px-5 py-2.5 bg-amber-500 hover:bg-amber-400 text-black font-bold text-sm rounded-xl inline-flex items-center gap-2 transition cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>إعادة عرض جميع الأنواع</span>
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredLetters.map((letter) => (
            <article
              key={letter.id}
              className="rounded-2xl bg-zinc-950 border border-amber-500/25 overflow-hidden shadow-xl hover:border-amber-400 transition duration-300 flex flex-col justify-between group"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-black">
                <ResilientImage
                  src={letter.image}
                  alt={letter.title}
                  fallbackTitle={letter.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/25 to-transparent pointer-events-none" />
                <div className="absolute top-3 right-3 px-2.5 py-1 rounded-lg bg-black/80 border border-amber-500/35 text-[11px] font-bold text-amber-300 flex items-center gap-1 tabular-nums pointer-events-none">
                  <Film className="w-3.5 h-3.5 text-amber-400" />
                  <span>{letter.videos.length} فيديوهات</span>
                </div>
                {onOpenImage && (
                  <button
                    type="button"
                    aria-label={`تكبير صورة ${letter.title}`}
                    onClick={() => onOpenImage(letter.image, letter.title)}
                    className="absolute top-3 left-3 w-10 h-10 rounded-xl bg-black/80 hover:bg-amber-500 text-amber-300 hover:text-black border border-amber-500/35 flex items-center justify-center transition cursor-pointer"
                  >
                    <Expand className="w-4 h-4" />
                  </button>
                )}
                <button
                  type="button"
                  aria-label={`تشغيل عرض ${letter.title}`}
                  onClick={() =>
                    onPlayVideo({
                      id: letter.id,
                      title: letter.title,
                      duration: letter.videos[0]?.duration ?? '00:20',
                      thumbnail: letter.videos[0]?.thumbnail ?? letter.videoThumb,
                      videoUrl: letter.videoUrl,
                      category: letter.category,
                      style: letter.videos[0]?.style ?? letter.category,
                      description: letter.desc,
                      clips: letter.videos,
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
                  <div className="flex items-center gap-2 text-xs font-semibold text-amber-400 mb-2">
                    <span>حروف {letter.category}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">رقم {letter.id}</span>
                  </div>
                  <h3 className="text-lg font-extrabold text-white mb-2 group-hover:text-amber-300 transition-colors">
                    {letter.title}
                  </h3>
                  <p className="text-gray-300 text-sm leading-relaxed mb-4">{letter.desc}</p>

                  <div className="space-y-2 mb-4 bg-zinc-900/70 p-3.5 rounded-xl border border-zinc-800/90 text-xs text-gray-300">
                    <div>
                      <span className="text-amber-400 font-bold block mb-0.5">
                        الخامة والتصنيع:
                      </span>
                      <span>{letter.material}</span>
                    </div>
                    <div className="pt-2 border-t border-zinc-800">
                      <span className="text-amber-400 font-bold block mb-0.5">نظام الإضاءة:</span>
                      <span>{letter.lighting}</span>
                    </div>
                  </div>

                  <div className="mb-5">
                    <span className="text-[11px] font-bold text-amber-400 flex items-center gap-1.5 mb-2">
                      <Film className="w-3.5 h-3.5" />
                      <span>فيديوهات العرض ({letter.videos.length}):</span>
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {letter.videos.map((clip, idx) => (
                        <button
                          key={clip.id}
                          type="button"
                          aria-label={`تشغيل فيديو ${clip.style} لحرف ${letter.title}`}
                          onClick={() =>
                            onPlayVideo({
                              id: letter.id,
                              title: letter.title,
                              duration: clip.duration,
                              thumbnail: clip.thumbnail,
                              videoUrl: letter.videoUrl,
                              category: letter.category,
                              style: clip.style,
                              description: letter.desc,
                              clips: letter.videos,
                              initialClipIndex: idx,
                            })
                          }
                          className="px-2.5 py-1.5 rounded-lg bg-zinc-900 hover:bg-amber-500/15 border border-amber-500/25 hover:border-amber-400 text-[11px] font-semibold text-gray-200 hover:text-amber-300 transition flex items-center gap-1 cursor-pointer"
                        >
                          <Play className="w-3 h-3 text-amber-400 fill-current shrink-0" />
                          <span>{clip.style}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-zinc-800 flex items-center justify-between gap-2.5">
                  <button
                    type="button"
                    onClick={() => onRequestQuote(letter.title)}
                    className="flex-1 py-2.5 px-3 bg-gradient-to-r from-amber-600 to-yellow-500 text-black font-extrabold text-xs rounded-xl hover:brightness-110 transition text-center cursor-pointer"
                  >
                    اطلب السعر الآن
                  </button>
                  <a
                    href={buildWhatsAppUrl(
                      `مرحباً مهندس محمود شعبان، أود معرفة السعر وتنفيذ: ${letter.title}`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="py-2.5 px-3 bg-zinc-900 hover:bg-green-600 text-green-400 hover:text-white border border-green-500/35 font-bold text-xs rounded-xl transition flex items-center gap-1.5 whitespace-nowrap shrink-0"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>واتساب</span>
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
      </RevealOnScroll>
    </section>
  );
};
