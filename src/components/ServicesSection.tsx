import React from 'react';
import { CheckCircle2, Expand, Film, MessageSquare, Play } from 'lucide-react';
import { SERVICE_CATEGORIES, SERVICES, type VideoItem } from '../data/catalog';
import { buildWhatsAppUrl, filterServices } from '../utils/filters';
import { ResilientImage } from './ResilientImage';
import { RevealOnScroll } from './RevealOnScroll';

interface ServicesSectionProps {
  selectedCategory: string;
  onSelectCategory: (category: string) => void;
  onOpenImage?: (src: string, title: string) => void;
  onPlayVideo: (video: VideoItem) => void;
  onRequestQuote: (productTitle: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({
  selectedCategory,
  onSelectCategory,
  onOpenImage,
  onPlayVideo,
  onRequestQuote,
}) => {
  const filteredServices = filterServices(SERVICES, selectedCategory);

  return (
    <section id="services" className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      <RevealOnScroll>
      <div className="text-center mb-12">
        <span className="text-amber-400 font-bold text-sm mb-2 block">
          الكتالوج الشامل للدعاية والواجهات
        </span>
        <h2 className="text-3xl md:text-5xl font-black text-white mb-4">
          أقسام الخدمات الاحترافية <span className="gold-gradient-text">(15 قسماً)</span>
        </h2>
        <p className="text-gray-300 max-w-2xl mx-auto text-sm sm:text-base">
          تصفح خدماتنا المتكاملة في واجهات الكلادينج والحروف البارزة والمطبوعات والنيون بتصاميم فريدة مخصصة للدعاية والإعلان.
        </p>

        {/* Interactive Category Filter Buttons */}
        <div
          role="group"
          aria-label="تصفية الخدمات حسب القسم"
          className="flex flex-wrap justify-center gap-2 mt-8"
        >
          {SERVICE_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => onSelectCategory(cat)}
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
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
        {filteredServices.map((service) => (
          <article
            key={service.id}
            className="group rounded-2xl bg-zinc-900/75 border border-amber-500/20 overflow-hidden shadow-xl hover:border-amber-500/60 transition duration-300 flex flex-col justify-between"
          >
            <div className="relative aspect-[4/3] overflow-hidden bg-black">
              <ResilientImage
                src={service.image}
                alt={service.title}
                fallbackTitle={service.title}
                className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent pointer-events-none" />
              <div className="absolute top-3 right-3 px-2.5 py-1 rounded-lg bg-black/80 border border-amber-500/35 text-[11px] font-bold text-amber-300 flex items-center gap-1 tabular-nums pointer-events-none">
                <Film className="w-3.5 h-3.5 text-amber-400" />
                <span>{service.videos.length} فيديوهات</span>
              </div>
              {onOpenImage && (
                <button
                  type="button"
                  aria-label={`تكبير صورة خدمة ${service.title}`}
                  onClick={() => onOpenImage(service.image, service.title)}
                  className="absolute top-3 left-3 w-10 h-10 rounded-xl bg-black/80 hover:bg-amber-500 text-amber-300 hover:text-black border border-amber-500/35 flex items-center justify-center transition cursor-pointer"
                >
                  <Expand className="w-4 h-4" />
                </button>
              )}
              <button
                type="button"
                aria-label={`تشغيل عرض فيديو خدمة ${service.title}`}
                onClick={() =>
                  onPlayVideo({
                    id: service.id,
                    title: service.title,
                    duration: service.videos[0]?.duration ?? '00:20',
                    thumbnail: service.videos[0]?.thumbnail ?? service.videoThumb,
                    videoUrl: service.videoUrl,
                    category: service.category,
                    style: service.videos[0]?.style ?? service.category,
                    description: service.desc,
                    clips: service.videos,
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
                  <span>{service.category}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">خدمة {service.id}</span>
                </div>
                <h3 className="text-xl font-extrabold text-white mb-2 group-hover:text-amber-300 transition-colors">
                  {service.title}
                </h3>
                <p className="text-gray-300 text-sm leading-relaxed mb-5">{service.desc}</p>

                <ul className="space-y-1.5 mb-5">
                  {service.features.map((feat) => (
                    <li key={feat} className="flex items-center gap-2 text-xs text-gray-300">
                      <CheckCircle2 className="w-4 h-4 text-amber-500 shrink-0" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <div className="mb-5 pt-3 border-t border-zinc-800/80">
                  <span className="text-[11px] font-bold text-amber-400 flex items-center gap-1.5 mb-2">
                    <Film className="w-3.5 h-3.5" />
                    <span>فيديوهات العرض الواقعية ({service.videos.length}):</span>
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {service.videos.map((clip, idx) => (
                      <button
                        key={clip.id}
                        type="button"
                        aria-label={`تشغيل فيديو ${clip.style} لخدمة ${service.title}`}
                        onClick={() =>
                          onPlayVideo({
                            id: service.id,
                            title: service.title,
                            duration: clip.duration,
                            thumbnail: clip.thumbnail,
                            videoUrl: service.videoUrl,
                            category: service.category,
                            style: clip.style,
                            description: service.desc,
                            clips: service.videos,
                            initialClipIndex: idx,
                          })
                        }
                        className="px-2.5 py-1.5 rounded-lg bg-zinc-950 hover:bg-amber-500/15 border border-amber-500/25 hover:border-amber-400 text-[11px] font-semibold text-gray-200 hover:text-amber-300 transition flex items-center gap-1 cursor-pointer"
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
                  onClick={() => onRequestQuote(service.title)}
                  className="flex-1 py-2.5 px-3 bg-gradient-to-r from-amber-600 to-yellow-500 text-black font-extrabold text-xs rounded-xl hover:brightness-110 transition text-center cursor-pointer"
                >
                  اطلب السعر الآن
                </button>
                <a
                  href={buildWhatsAppUrl(
                    `مرحباً مهندس محمود شعبان، أود الاستفسار عن السعر والتنفيذ لخدمة: ${service.title}`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="py-2.5 px-3 bg-zinc-950 hover:bg-green-600 text-green-400 hover:text-white border border-green-500/35 font-bold text-xs rounded-xl transition flex items-center gap-1.5 whitespace-nowrap shrink-0"
                >
                  <MessageSquare className="w-4 h-4" />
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
