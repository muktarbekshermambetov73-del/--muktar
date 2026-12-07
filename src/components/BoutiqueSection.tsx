import { useState } from 'react';
import { Clock, MapPin, Phone } from 'lucide-react';
import { Language, TRANSLATIONS } from '../i18n/translations';

interface BoutiqueSectionProps {
  lang: Language;
  onOpenAppointment: () => void;
}

export function BoutiqueSection({
  lang,
  onOpenAppointment,
}: BoutiqueSectionProps) {
  const [mapType, setMapType] = useState<'roadmap' | 'satellite'>('roadmap');
  const t = TRANSLATIONS[lang].boutique;
  const apiKey = (
    import.meta.env.VITE_GOOGLE_MAPS_API_KEY as string | undefined
  )?.trim();

  const coordinates = '42.847289,74.585726';

  const embedUrl = apiKey
    ? (() => {
        const params = new URLSearchParams({
          key: apiKey,
          q: coordinates,
          zoom: '17',
          maptype: mapType,
          language: lang,
          region: 'KG',
          solution_id: 'gmp_mcp_codeassist_v1_aistudio',
        });
        return `https://www.google.com/maps/embed/v1/place?${params.toString()}`;
      })()
    : `https://maps.google.com/maps?q=${coordinates}&t=${
        mapType === 'satellite' ? 'k' : 'm'
      }&z=17&hl=${lang}&output=embed`;

  return (
    <section id="boutique" className="py-16 lg:py-24 border-b border-[#DFDDD6]">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left: Bishkek Boutique Information */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <p className="text-[12px] uppercase tracking-[0.14em] text-[#5C5A55] mb-3">
                {t.eyebrow}
              </p>
              <h2 className="font-display text-3xl sm:text-4xl font-normal text-[#141413] text-balance mb-6">
                {t.title}
              </h2>
              <p className="text-[15px] leading-[1.65] text-[#4A4945] mb-8">
                {t.description}
              </p>

              <div className="space-y-5 border-t border-[#DFDDD6] pt-6">
                <div className="flex items-start gap-3.5">
                  <MapPin className="w-4 h-4 text-[#8C6D46] mt-1 shrink-0" />
                  <div>
                    <p className="text-[14px] font-semibold text-[#141413]">
                      {t.addressTitle}
                    </p>
                    <p className="text-[13px] text-[#5C5A55] mt-0.5">
                      {t.addressSub}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="w-4 h-4 text-[#8C6D46] mt-1 shrink-0" />
                  <div>
                    <p className="text-[14px] font-semibold text-[#141413] tabular-nums">
                      {t.hoursTitle}
                    </p>
                    <p className="text-[13px] text-[#5C5A55] mt-0.5">
                      {t.hoursSub}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="w-4 h-4 text-[#8C6D46] mt-1 shrink-0" />
                  <div>
                    <p className="text-[14px] font-semibold text-[#141413] tabular-nums">
                      +996 (555) 420-800
                    </p>
                    <p className="text-[13px] text-[#5C5A55] mt-0.5">
                      {t.phoneSub}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 pt-6 border-t border-[#DFDDD6] flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={onOpenAppointment}
                className="px-6 py-3 bg-[#141413] text-[#FAF9F6] text-[14px] font-medium hover:bg-[#2C2B29] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                {t.bookVisit}
              </button>
              <a
                href="tel:+996555420800"
                className="px-5 py-3 border border-[#DFDDD6] text-[14px] font-medium text-[#141413] hover:border-[#141413] transition-colors whitespace-nowrap shrink-0"
              >
                {t.callBoutique}
              </a>
            </div>
          </div>

          {/* Right: Interactive Google Maps Iframe Embed */}
          <div className="lg:col-span-7">
            <div className="w-full h-full bg-[#FAF9F6] border border-[#DFDDD6] p-5 sm:p-6 flex flex-col justify-between gap-4">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#E7E5DE]">
                <span className="text-[12px] text-[#5C5A55]">{t.mapLabel}</span>

                <div
                  role="tablist"
                  aria-label={t.mapModeAria}
                  className="inline-flex items-center p-0.5 bg-[#ECEAE4] border border-[#DFDDD6]"
                >
                  <button
                    type="button"
                    role="tab"
                    aria-selected={mapType === 'roadmap'}
                    onClick={() => setMapType('roadmap')}
                    className={`px-3 py-1 text-[12px] font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      mapType === 'roadmap'
                        ? 'bg-[#FAF9F6] text-[#141413]'
                        : 'text-[#5C5A55] hover:text-[#141413]'
                    }`}
                  >
                    {t.mapRoad}
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={mapType === 'satellite'}
                    onClick={() => setMapType('satellite')}
                    className={`px-3 py-1 text-[12px] font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      mapType === 'satellite'
                        ? 'bg-[#FAF9F6] text-[#141413]'
                        : 'text-[#5C5A55] hover:text-[#141413]'
                    }`}
                  >
                    {t.mapSatellite}
                  </button>
                </div>
              </div>

              <div className="relative w-full h-[360px] sm:h-[400px] lg:h-[430px] bg-[#ECEAE4] border border-[#E7E5DE] overflow-hidden">
                <iframe
                  title={t.iframeTitle}
                  src={embedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  referrerPolicy="strict-origin-when-cross-origin"
                  className="w-full h-full block"
                />
              </div>

              <div className="pt-2 flex flex-wrap items-center justify-between gap-2 text-[12px] text-[#5C5A55]">
                <span>{t.landmark}</span>
                <a
                  href={`https://maps.google.com/?q=${coordinates}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline underline-offset-4 hover:text-[#141413] transition-colors"
                >
                  {t.openMaps}
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
