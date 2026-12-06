import {
  LANGUAGE_OPTIONS,
  Language,
  TRANSLATIONS,
} from '../i18n/translations';

interface FooterProps {
  lang: Language;
  onChangeLang: (lang: Language) => void;
}

export function Footer({ lang, onChangeLang }: FooterProps) {
  const t = TRANSLATIONS[lang].footer;

  return (
    <footer className="bg-[#F6F5F2] py-12">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8 pb-8 border-b border-[#DFDDD6]">
          <div>
            <span className="font-display text-2xl font-semibold tracking-[0.18em] text-[#141413]">
              VERRE
            </span>
            <p className="text-[13px] text-[#5C5A55] mt-2">{t.tagline}</p>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <nav
              aria-label={t.navAria}
              className="flex flex-wrap items-center gap-6 text-[13px] text-[#4A4945]"
            >
              <a
                href="#collection"
                className="hover:text-[#141413] transition-colors"
              >
                {t.collection}
              </a>
              <a
                href="#atelier"
                className="hover:text-[#141413] transition-colors"
              >
                {t.atelier}
              </a>
              <a
                href="#boutique"
                className="hover:text-[#141413] transition-colors"
              >
                {t.boutique}
              </a>
              <a
                href="tel:+996555420800"
                className="hover:text-[#141413] transition-colors tabular-nums"
              >
                +996 (555) 420-800
              </a>
            </nav>

            <div className="inline-flex items-center p-0.5 bg-[#ECEAE4] border border-[#DFDDD6]">
              {LANGUAGE_OPTIONS.map((option) => (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => onChangeLang(option.id)}
                  className={`px-2.5 py-1 text-[12px] font-medium transition-colors cursor-pointer ${
                    lang === option.id
                      ? 'bg-[#FAF9F6] text-[#141413]'
                      : 'text-[#5C5A55] hover:text-[#141413]'
                  }`}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[12px] text-[#5C5A55]">
          <p>{t.copyright}</p>
          <p>{t.craftNote}</p>
        </div>
      </div>
    </footer>
  );
}
