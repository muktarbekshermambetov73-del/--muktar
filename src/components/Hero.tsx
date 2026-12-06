import { ArrowRight } from 'lucide-react';
import { HERO_IMAGE } from '../data/catalog';
import {
  LANGUAGE_OPTIONS,
  Language,
  TRANSLATIONS,
} from '../i18n/translations';
import { MediaImage } from './MediaImage';

interface HeroProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
  onOpenAppointment: () => void;
}

export function Hero({ lang, onChangeLang, onOpenAppointment }: HeroProps) {
  const t = TRANSLATIONS[lang].hero;

  return (
    <section id="top" className="border-b border-[#DFDDD6]">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 pt-10 pb-12 lg:pt-14 lg:pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left editorial content */}
          <div className="lg:col-span-5 flex flex-col justify-between py-2">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                <p className="text-[13px] text-[#5C5A55] tracking-[0.04em]">
                  {t.kicker}
                </p>

                {/* Trilingual Language Switcher */}
                <div
                  role="group"
                  aria-label="Language switcher"
                  className="inline-flex items-center p-0.5 bg-[#ECEAE4] border border-[#DFDDD6]"
                >
                  {LANGUAGE_OPTIONS.map((option) => {
                    const isActive = lang === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => onChangeLang(option.id)}
                        className={`px-2.5 py-1 text-[12px] font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                          isActive
                            ? 'bg-[#FAF9F6] text-[#141413] shadow-xs'
                            : 'text-[#5C5A55] hover:text-[#141413]'
                        }`}
                      >
                        {option.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <h1 className="font-display text-[clamp(2.5rem,4.4vw,4rem)] leading-[1.04] font-normal text-[#141413] text-balance mb-6">
                {t.title}
              </h1>
              <p className="text-[15px] sm:text-base leading-[1.65] text-[#4A4945] max-w-[44ch]">
                {t.description}
              </p>
            </div>

            <div className="mt-10 pt-6 border-t border-[#DFDDD6] flex flex-wrap items-center gap-6">
              <a
                href="#collection"
                className="inline-flex items-center gap-3 px-6 py-3 bg-[#141413] text-[#FAF9F6] text-[14px] font-medium hover:bg-[#2C2B29] transition-colors duration-150 whitespace-nowrap shrink-0"
              >
                <span>{t.ctaPrimary}</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={onOpenAppointment}
                className="text-[14px] font-medium text-[#141413] hover:text-[#8C6D46] underline underline-offset-4 transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer"
              >
                {t.ctaSecondary}
              </button>
            </div>
          </div>

          {/* Right visual anchor */}
          <div className="lg:col-span-7">
            <div className="relative w-full h-full min-h-[300px] sm:min-h-[420px] lg:min-h-[500px] bg-[#ECEAE4] overflow-hidden border border-[#DFDDD6]">
              <MediaImage
                src={HERO_IMAGE}
                alt={t.imageAlt}
                fallbackTitle={t.imageFallback}
                className="w-full h-full lg:h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Full-width 4-column specification strip below hero split */}
        <div className="mt-12 pt-8 border-t border-[#DFDDD6] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {t.pillars.map((pillar) => (
            <div key={pillar.index} className="space-y-1.5">
              <p className="text-[14px] font-semibold text-[#141413]">
                <span className="text-[#8C6D46] font-normal mr-2 tabular-nums">
                  {pillar.index}
                </span>
                {pillar.title}
              </p>
              <p className="text-[13px] leading-[1.55] text-[#5C5A55]">
                {pillar.detail}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
