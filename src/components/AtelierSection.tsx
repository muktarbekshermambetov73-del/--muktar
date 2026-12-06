import { useState } from 'react';
import { ATELIER_IMAGE, ATELIER_TABS } from '../data/catalog';
import { Language, TRANSLATIONS } from '../i18n/translations';
import { MediaImage } from './MediaImage';

interface AtelierSectionProps {
  lang: Language;
  onOpenAppointment: () => void;
}

export function AtelierSection({
  lang,
  onOpenAppointment,
}: AtelierSectionProps) {
  const [activeTabId, setActiveTabId] = useState(ATELIER_TABS[0].id);
  const currentTab =
    ATELIER_TABS.find((t) => t.id === activeTabId) || ATELIER_TABS[0];
  const t = TRANSLATIONS[lang].atelier;

  return (
    <section
      id="atelier"
      className="border-b border-[#DFDDD6] py-16 lg:py-24 bg-[#EFECE5]"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left: Atelier interior photo */}
          <div className="lg:col-span-6">
            <div className="w-full h-full min-h-[320px] lg:min-h-[500px] bg-[#E2DFD7] border border-[#DFDDD6] overflow-hidden">
              <MediaImage
                src={ATELIER_IMAGE}
                alt={t.imageAlt}
                fallbackTitle={t.imageFallback}
                className="w-full h-full lg:h-full object-cover"
              />
            </div>
          </div>

          {/* Right: Interactive Optometry & ZEISS Specification Module */}
          <div className="lg:col-span-6 flex flex-col justify-between py-2">
            <div>
              <p className="text-[12px] uppercase tracking-[0.14em] text-[#5C5A55] mb-3">
                {t.eyebrow}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-normal text-[#141413] text-balance mb-6">
                {t.title}
              </h2>

              {/* Segmented Tabs */}
              <div
                role="tablist"
                aria-label={t.tabsAria}
                className="flex flex-wrap gap-1 p-1 bg-[#E5E2DA] border border-[#D8D4CA] mb-8"
              >
                {ATELIER_TABS.map((tab) => {
                  const isActive = tab.id === activeTabId;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setActiveTabId(tab.id)}
                      className={`px-3.5 py-2 text-[13px] font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                        isActive
                          ? 'bg-[#FAF9F6] text-[#141413] shadow-xs'
                          : 'text-[#5C5A55] hover:text-[#141413]'
                      }`}
                    >
                      {tab.label[lang]}
                    </button>
                  );
                })}
              </div>

              {/* Active Tab Panel */}
              <div className="space-y-6">
                <div>
                  <h3 className="text-[18px] font-semibold text-[#141413] mb-2">
                    {currentTab.title[lang]}
                  </h3>
                  <p className="text-[15px] leading-[1.65] text-[#4A4945]">
                    {currentTab.description[lang]}
                  </p>
                </div>

                {/* Hairline Metrics Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-6 border-t border-[#D8D4CA]">
                  {currentTab.metrics.map((metric) => (
                    <div key={metric.label.en}>
                      <p className="font-display text-2xl sm:text-[28px] font-medium text-[#141413] tabular-nums">
                        {metric.value[lang]}
                      </p>
                      <p className="text-[12px] text-[#5C5A55] mt-1">
                        {metric.label[lang]}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-10 pt-6 border-t border-[#D8D4CA] flex flex-wrap items-center justify-between gap-4">
              <p className="text-[13px] text-[#5C5A55]">{t.note}</p>
              <button
                type="button"
                onClick={onOpenAppointment}
                className="px-5 py-2.5 bg-[#141413] text-[#FAF9F6] text-[13px] font-medium hover:bg-[#2C2B29] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {t.cta}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
