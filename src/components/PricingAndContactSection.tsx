import React from 'react';
import { Building2, Loader2, MapPin, MessageSquare, Phone, Send, Sparkles } from 'lucide-react';
import { LETTERS_GALLERY, SERVICES } from '../data/catalog';
import {
  BUSINESS_PHONE_DISPLAY,
  buildWhatsAppUrl,
  type QuoteFormData,
} from '../utils/filters';
import { QrContactCard } from './QrContactCard';
import { RevealOnScroll } from './RevealOnScroll';

interface PricingAndContactSectionProps {
  quoteForm: QuoteFormData;
  quoteError: string | null;
  quoteSuccessMessage: string | null;
  quoteSubmitting: boolean;
  lastWhatsAppUrl: string | null;
  selectedQuoteBanner: string | null;
  onUpdateField: (field: keyof QuoteFormData, value: string) => void;
  onSubmitQuote: (e: React.FormEvent) => void;
}

export const PricingAndContactSection: React.FC<PricingAndContactSectionProps> = ({
  quoteForm,
  quoteError,
  quoteSuccessMessage,
  quoteSubmitting,
  lastWhatsAppUrl,
  selectedQuoteBanner,
  onUpdateField,
  onSubmitQuote,
}) => {
  const isKnownOption =
    SERVICES.some((s) => s.title === quoteForm.service) ||
    LETTERS_GALLERY.some((l) => l.title === quoteForm.service);

  return (
    <section
      id="contact"
      className="py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto border-t border-zinc-900"
    >
      <RevealOnScroll>
        <div className="text-center mb-12">
          <span className="text-amber-400 font-bold text-sm mb-2 block">
            التسعير الشخصي والتنفيذ المباشر حسب المقاس والخامة
          </span>
          <h2 className="text-3xl md:text-5xl font-black text-white mb-4">
            اطلب <span className="gold-gradient-text">السعر الآن</span> وتواصل معنا
          </h2>
          <p className="text-gray-300 max-w-2xl mx-auto text-sm sm:text-base">
            تُحدَّد التكلفة بدقة بالتواصل المباشر مع مهندس محمود شعبان وفق المقاسات الهندسية ونوع الحروف والخامات المختارة لمشروعك.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Contact Details + Scannable QR Code */}
          <div className="p-7 sm:p-8 rounded-2xl bg-zinc-900/75 border border-amber-500/25 luxury-gold-frame flex flex-col justify-between">
            <div>
              <h3 className="text-2xl font-extrabold text-white mb-6">
                بيانات التواصل المباشر والفرع الرئيسي
              </h3>

              <div className="space-y-5">
                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0">
                    <Building2 className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs text-gray-400 block mb-0.5">اسم المؤسسة</span>
                    <span className="text-base sm:text-lg font-bold text-white">
                      مهندس محمود شعبان للدعاية والإعلان والتكنولوجيا
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs text-gray-400 block mb-0.5">العنوان الرئيسي</span>
                    <span className="text-base sm:text-lg font-bold text-white">
                      محافظة المنيا، مركز بني مزار، مصر
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-center justify-center text-amber-400 shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-xs text-gray-400 block mb-0.5">رقم الهاتف / واتساب</span>
                    <a
                      href={`tel:${BUSINESS_PHONE_DISPLAY}`}
                      className="text-lg font-bold text-amber-400 hover:underline tabular-nums"
                    >
                      {BUSINESS_PHONE_DISPLAY}
                    </a>
                  </div>
                </div>
              </div>

              <QrContactCard />
            </div>

            <div className="mt-8 pt-6 border-t border-zinc-800 flex flex-wrap gap-3">
              <a
                href={buildWhatsAppUrl(
                  `مرحباً مهندس محمود شعبان، أود طلب السعر والتفاصيل لمنتج/خدمة: ${quoteForm.service}`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 min-w-[180px] py-3 bg-green-600 hover:bg-green-500 text-white font-bold rounded-xl transition text-center flex items-center justify-center gap-2"
              >
                <MessageSquare className="w-5 h-5" />
                <span>تواصل معنا عبر واتساب</span>
              </a>
              <a
                href={`tel:${BUSINESS_PHONE_DISPLAY}`}
                className="flex-1 min-w-[180px] py-3 bg-amber-500 hover:bg-amber-400 text-black font-bold rounded-xl transition text-center flex items-center justify-center gap-2"
              >
                <Phone className="w-5 h-5" />
                <span>اتصال هاتفي مباشر</span>
              </a>
            </div>
          </div>

          {/* Custom Quote Request Form */}
          <div className="p-7 sm:p-8 rounded-2xl bg-zinc-900/75 border border-amber-500/25 luxury-gold-frame">
            <h3 className="text-2xl font-extrabold text-white mb-2">
              اطلب السعر ومعاينة مشروعك الآن
            </h3>
            <p className="text-gray-400 text-sm mb-6">
              أرسل مواصفات اليافطة أو نوع الحرف والمقاس التقريبي ليتم التواصل معك فوراً بالتسعير المخصص عبر واتساب أو الهاتف.
            </p>

            {selectedQuoteBanner && (
              <div
                role="status"
                className="mb-5 p-4 rounded-xl bg-amber-500/10 border border-amber-400/45 text-amber-200 text-sm font-bold flex items-center gap-2.5"
              >
                <Sparkles className="w-4 h-4 text-amber-400 shrink-0" />
                <span>تم تحديد اختيارك لطلب السعر: {selectedQuoteBanner}</span>
              </div>
            )}

            {quoteError && (
              <div
                role="alert"
                className="mb-5 p-4 rounded-xl bg-red-950/70 border border-red-500/60 text-red-200 text-sm font-bold"
              >
                {quoteError}
              </div>
            )}

            {quoteSuccessMessage && (
              <div
                role="status"
                className="mb-5 p-4 rounded-xl bg-emerald-950/70 border border-emerald-500/60 text-emerald-200 text-sm font-bold flex flex-col gap-3"
              >
                <span>{quoteSuccessMessage}</span>
                {lastWhatsAppUrl && (
                  <a
                    href={lastWhatsAppUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 bg-green-600 hover:bg-green-500 text-white rounded-xl text-xs font-extrabold transition w-max"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span>إرسال الطلب الآن عبر واتساب</span>
                  </a>
                )}
              </div>
            )}

            <form onSubmit={onSubmitQuote} noValidate className="space-y-4">
              <div>
                <label htmlFor="quote-name" className="block text-sm font-bold text-gray-200 mb-1.5">
                  الاسم الكريم
                </label>
                <input
                  id="quote-name"
                  type="text"
                  maxLength={100}
                  value={quoteForm.name}
                  onChange={(e) => onUpdateField('name', e.target.value)}
                  placeholder="أدخل اسمك أو اسم شركتك"
                  className="w-full px-4 py-3 bg-zinc-950 border border-zinc-800 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-amber-400 transition"
                />
              </div>

              <div>
                <label
                  htmlFor="quote-phone"
                  className="block text-sm font-bold text-gray-200 mb-1.5"
                >
                  رقم الهاتف / واتساب
                </label>
                <input
                  id="quote-phone"
                  type="tel"
                  maxLength={20}
                  value={quoteForm.phone}
                  onChange={(e) => onUpdateField('phone', e.target.value)}
                  placeholder="011xxxxxxxx"
                  className="w-full px-4 py-3 bg-zinc-950 border border-zinc-800 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-amber-400 transition"
                />
              </div>

              <div>
                <label
                  htmlFor="quote-service"
                  className="block text-sm font-bold text-gray-200 mb-1.5"
                >
                  نوع الخدمة أو الحرف المطلوب تسعيره
                </label>
                <select
                  id="quote-service"
                  value={quoteForm.service}
                  onChange={(e) => onUpdateField('service', e.target.value)}
                  className="w-full px-4 py-3 bg-zinc-950 border border-zinc-800 rounded-xl text-white focus:outline-none focus:border-amber-400 transition"
                >
                  {!isKnownOption && quoteForm.service && (
                    <option value={quoteForm.service}>{quoteForm.service}</option>
                  )}
                  <option value="تجهيز واجهة أو يافطة متكاملة حسب المقاس">
                    تجهيز واجهة أو يافطة متكاملة حسب المقاس
                  </option>
                  <optgroup label="الخدمات المتخصصة (15 قسماً)">
                    {SERVICES.map((s) => (
                      <option key={`srv-${s.id}`} value={s.title}>
                        {s.title}
                      </option>
                    ))}
                  </optgroup>
                  <optgroup label="أنواع الحروف الإعلانية (27 نوعاً)">
                    {LETTERS_GALLERY.map((l) => (
                      <option key={`let-${l.id}`} value={l.title}>
                        {l.title}
                      </option>
                    ))}
                  </optgroup>
                </select>
              </div>

              <div>
                <label
                  htmlFor="quote-dimensions"
                  className="block text-sm font-bold text-gray-200 mb-1.5"
                >
                  المقاسات التقريبية (إن وجدت)
                </label>
                <input
                  id="quote-dimensions"
                  type="text"
                  maxLength={160}
                  value={quoteForm.dimensions}
                  onChange={(e) => onUpdateField('dimensions', e.target.value)}
                  placeholder="مثال: الطول 5 متر × العرض 2 متر"
                  className="w-full px-4 py-3 bg-zinc-950 border border-zinc-800 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-amber-400 transition"
                />
              </div>

              <div>
                <label
                  htmlFor="quote-notes"
                  className="block text-sm font-bold text-gray-200 mb-1.5"
                >
                  ملاحظات إضافية
                </label>
                <textarea
                  id="quote-notes"
                  rows={3}
                  maxLength={600}
                  value={quoteForm.notes}
                  onChange={(e) => onUpdateField('notes', e.target.value)}
                  placeholder="اكتب تفاصيل الخامة أو الإضاءة المطلوبة..."
                  className="w-full px-4 py-3 bg-zinc-950 border border-zinc-800 rounded-xl text-white placeholder-gray-500 focus:outline-none focus:border-amber-400 transition"
                />
              </div>

              <button
                type="submit"
                disabled={quoteSubmitting}
                className="w-full py-3.5 bg-gradient-to-r from-amber-600 via-amber-500 to-yellow-500 text-black font-black text-base rounded-xl shadow-[0_0_22px_rgba(212,175,55,0.35)] hover:brightness-110 disabled:opacity-60 transition flex items-center justify-center gap-2 cursor-pointer"
              >
                {quoteSubmitting ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>جاري تسجيل الطلب...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-5 h-5" />
                    <span>اطلب السعر الآن وأرسل البيانات</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      </RevealOnScroll>
    </section>
  );
};

