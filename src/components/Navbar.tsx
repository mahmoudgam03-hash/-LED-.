import React from 'react';
import { Menu, X } from 'lucide-react';

export type SectionId =
  | 'home'
  | 'manufacturing-video'
  | 'services'
  | 'letters-gallery'
  | 'gallery'
  | 'videos'
  | 'contact';

interface NavbarProps {
  activeSection: SectionId;
  mobileMenuOpen: boolean;
  onToggleMobileMenu: () => void;
  onNavigate: (section: SectionId) => void;
}

const DESKTOP_LINKS: Array<{ id: SectionId; label: string }> = [
  { id: 'home', label: 'الرئيسية' },
  { id: 'manufacturing-video', label: 'التصنيع والتركيب' },
  { id: 'services', label: 'الخدمات' },
  { id: 'letters-gallery', label: 'عالم الحروف' },
  { id: 'gallery', label: 'معرض الأعمال' },
];

const MOBILE_LINKS: Array<{ id: SectionId; label: string }> = [
  { id: 'home', label: 'الرئيسية' },
  { id: 'manufacturing-video', label: 'فيديو التصنيع والخامات' },
  { id: 'services', label: 'الخدمات (15 قسماً)' },
  { id: 'letters-gallery', label: 'عالم الحروف (27 نوعاً)' },
  { id: 'gallery', label: 'معرض الأعمال' },
  { id: 'videos', label: 'قاعة الفيديوهات' },
  { id: 'contact', label: 'اطلب السعر الآن' },
];

export const Navbar: React.FC<NavbarProps> = ({
  activeSection,
  mobileMenuOpen,
  onToggleMobileMenu,
  onNavigate,
}) => {
  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, id: SectionId) => {
    e.preventDefault();
    onNavigate(id);
  };

  return (
    <header className="sticky top-0 z-40 bg-black/90 backdrop-blur-xl border-b border-amber-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6">
        {/* Zone 1: Single-line brand wordmark */}
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, 'home')}
          className="text-lg sm:text-xl font-black text-white whitespace-nowrap shrink-0 hover:text-amber-300 transition-colors"
        >
          مهندس <span className="gold-gradient-text">محمود شعبان</span>
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav aria-label="التنقل الرئيسي" className="hidden lg:flex items-center gap-6">
          {DESKTOP_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => handleLinkClick(e, link.id)}
                className={`text-sm font-bold whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
                  isActive
                    ? 'text-amber-400 border-amber-400'
                    : 'text-gray-300 border-transparent hover:text-amber-300'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action CTA + mobile drawer toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2 bg-gradient-to-r from-amber-600 to-yellow-500 text-black font-extrabold text-sm rounded-xl shadow-[0_0_18px_rgba(212,175,55,0.35)] hover:brightness-110 transition whitespace-nowrap shrink-0 cursor-pointer"
          >
            اطلب السعر الآن
          </button>

          <button
            type="button"
            onClick={onToggleMobileMenu}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'إغلاق القائمة' : 'فتح القائمة'}
            className="lg:hidden min-w-[44px] min-h-[44px] flex items-center justify-center text-amber-400 hover:bg-zinc-900 rounded-xl transition cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="قائمة الجوال"
          className="lg:hidden bg-zinc-950 border-b border-amber-500/20 px-5 py-4 flex flex-col gap-1"
        >
          {MOBILE_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => handleLinkClick(e, link.id)}
                className={`min-h-[44px] flex items-center text-base font-bold py-2 border-b border-zinc-900 last:border-b-0 transition-colors ${
                  isActive ? 'text-amber-400' : 'text-gray-200 hover:text-amber-400'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>
      )}
    </header>
  );
};
