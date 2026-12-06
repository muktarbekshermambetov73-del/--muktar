import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import {
  LANGUAGE_OPTIONS,
  Language,
  TRANSLATIONS,
} from '../i18n/translations';

interface NavbarProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  cartCount: number;
  onOpenCart: () => void;
  onOpenAppointment: () => void;
}

export function Navbar({
  lang,
  onChangeLang,
  cartCount,
  onOpenCart,
  onOpenAppointment,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const t = TRANSLATIONS[lang].nav;

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-40 bg-[#F6F5F2]/95 backdrop-blur-sm border-b border-[#DFDDD6]">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          className="font-display text-2xl sm:text-[26px] font-semibold tracking-[0.18em] text-[#141413] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8C6D46]"
        >
          VERRE
        </a>

        {/* Zone 2: 4 concise single-line nav links */}
        <nav
          aria-label={t.ariaLabel}
          className="hidden md:flex items-center gap-7 text-[13px] font-medium text-[#4A4945]"
        >
          <a
            href="#collection"
            className="hover:text-[#141413] hover:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            {t.collection}
          </a>
          <a
            href="#atelier"
            className="hover:text-[#141413] hover:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            {t.atelier}
          </a>
          <a
            href="#boutique"
            className="hover:text-[#141413] hover:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            {t.boutique}
          </a>
          <button
            type="button"
            onClick={onOpenCart}
            className="hover:text-[#141413] hover:underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer tabular-nums"
          >
            {t.cart} ({cartCount})
          </button>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenAppointment}
            className="px-4 py-2 text-[13px] font-medium text-[#FAF9F6] bg-[#141413] hover:bg-[#2C2B29] transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8C6D46]"
          >
            {t.bookAppointment}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? t.closeMenu : t.openMenu}
            className="md:hidden p-2 text-[#141413] hover:bg-[#ECEAE4] transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" />
            ) : (
              <Menu className="w-5 h-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-[#DFDDD6] bg-[#F6F5F2] px-5 py-4">
          <nav className="flex flex-col gap-3 text-sm font-medium text-[#141413]">
            <a
              href="#collection"
              onClick={handleLinkClick}
              className="py-2 border-b border-[#E7E5DE]"
            >
              {t.collection}
            </a>
            <a
              href="#atelier"
              onClick={handleLinkClick}
              className="py-2 border-b border-[#E7E5DE]"
            >
              {t.atelier}
            </a>
            <a
              href="#boutique"
              onClick={handleLinkClick}
              className="py-2 border-b border-[#E7E5DE]"
            >
              {t.boutiqueMobile}
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenCart();
              }}
              className="py-2 border-b border-[#E7E5DE] text-left flex items-center justify-between tabular-nums cursor-pointer"
            >
              <span>{t.cart}</span>
              <span>{cartCount}</span>
            </button>

            <div className="pt-2 flex items-center gap-2">
              {LANGUAGE_OPTIONS.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => {
                    onChangeLang(option.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`px-3 py-1.5 text-[12px] border cursor-pointer transition-colors ${
                    lang === option.id
                      ? 'border-[#141413] bg-[#141413] text-[#FAF9F6]'
                      : 'border-[#DFDDD6] text-[#5C5A55]'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
