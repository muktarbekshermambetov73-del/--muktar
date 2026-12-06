import { useMemo, useState } from 'react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import {
  EyewearProduct,
  PRODUCTS,
  formatKGS,
} from '../data/catalog';
import { Language, TRANSLATIONS } from '../i18n/translations';
import { MediaImage } from './MediaImage';

type FilterType = 'all' | 'optical' | 'sun' | 'titanium' | 'acetate';

interface CollectionSectionProps {
  lang: Language;
  onSelectProduct: (product: EyewearProduct) => void;
  onQuickAdd: (product: EyewearProduct) => void;
}

export function CollectionSection({
  lang,
  onSelectProduct,
  onQuickAdd,
}: CollectionSectionProps) {
  const [activeFilter, setActiveFilter] = useState<FilterType>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const t = TRANSLATIONS[lang].collection;

  const filterOptions: Array<{ id: FilterType; label: string }> = [
    { id: 'all', label: t.filters.all },
    { id: 'optical', label: t.filters.optical },
    { id: 'sun', label: t.filters.sun },
    { id: 'titanium', label: t.filters.titanium },
    { id: 'acetate', label: t.filters.acetate },
  ];

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return PRODUCTS.filter((item) => {
      const matchesFilter =
        activeFilter === 'all' ||
        item.category === activeFilter ||
        item.material === activeFilter;

      if (!matchesFilter) return false;
      if (!query) return true;

      return (
        item.name.toLowerCase().includes(query) ||
        item.brand.toLowerCase().includes(query) ||
        item.materialLabel[lang].toLowerCase().includes(query) ||
        item.origin[lang].toLowerCase().includes(query)
      );
    });
  }, [activeFilter, searchQuery, lang]);

  return (
    <section id="collection" className="border-b border-[#DFDDD6] py-16 lg:py-24">
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8">
        {/* Section header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#DFDDD6]">
          <div>
            <p className="text-[12px] uppercase tracking-[0.14em] text-[#5C5A55] mb-3">
              {t.eyebrow}
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-normal text-[#141413] text-balance">
              {t.title}
            </h2>
          </div>

          <p className="text-[14px] text-[#5C5A55] max-w-[42ch] leading-relaxed">
            {t.subtitle}
          </p>
        </div>

        {/* Interactive Filter Tabs & Search Bar */}
        <div className="py-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label={t.filterAria}
            className="flex flex-wrap items-center gap-1.5 p-1 bg-[#ECEAE4] border border-[#DFDDD6]"
          >
            {filterOptions.map((option) => {
              const isActive = activeFilter === option.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(option.id)}
                  className={`px-3.5 py-2 text-[13px] font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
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

          <div className="relative w-full md:w-72">
            <Search className="w-4 h-4 text-[#5C5A55] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.searchPlaceholder}
              aria-label={t.searchAria}
              className="w-full pl-10 pr-9 py-2.5 text-[13px] bg-[#FAF9F6] border border-[#DFDDD6] text-[#141413] placeholder:text-[#8A8780] focus:outline-none focus:border-[#141413] transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                aria-label={t.clearSearch}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#5C5A55] hover:text-[#141413] cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="py-16 text-center border border-[#DFDDD6] bg-[#FAF9F6]">
            <SlidersHorizontal className="w-6 h-6 text-[#8C6D46] mx-auto mb-3 stroke-[1.5]" />
            <p className="font-display text-2xl text-[#141413] mb-2">
              {t.emptyTitle}
            </p>
            <p className="text-[14px] text-[#5C5A55] mb-6">
              {t.emptySubtitle}
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveFilter('all');
                setSearchQuery('');
              }}
              className="px-5 py-2.5 bg-[#141413] text-[#FAF9F6] text-[13px] font-medium hover:bg-[#2C2B29] transition-colors cursor-pointer"
            >
              {t.resetFilters}
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-2">
            {filteredProducts.map((product) => (
              <article
                key={product.id}
                className="group bg-[#FAF9F6] border border-[#DFDDD6] transition-transform duration-200 hover:-translate-y-0.5 flex flex-col"
              >
                {/* Product Photography */}
                <button
                  type="button"
                  onClick={() => onSelectProduct(product)}
                  className="block w-full aspect-[4/3] bg-[#ECEAE4] overflow-hidden text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-[#8C6D46]"
                >
                  <MediaImage
                    src={product.image}
                    alt={`${product.brand} ${product.name}`}
                    fallbackTitle={product.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </button>

                {/* Card Details */}
                <div className="p-6 flex-1 flex flex-col justify-between gap-5">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[12px] text-[#5C5A55] mb-2">
                      <span className="uppercase tracking-[0.1em]">
                        {product.brand} · {product.origin[lang]}
                      </span>
                      <span className="text-[#8C6D46] font-medium">
                        {product.availability[lang]}
                      </span>
                    </div>

                    <div className="flex items-baseline justify-between gap-4">
                      <button
                        type="button"
                        onClick={() => onSelectProduct(product)}
                        className="text-left cursor-pointer"
                      >
                        <h3 className="text-[19px] font-semibold text-[#141413] group-hover:text-[#8C6D46] transition-colors">
                          {product.name}
                        </h3>
                      </button>
                      <span className="text-[16px] font-semibold text-[#141413] tabular-nums whitespace-nowrap shrink-0">
                        {formatKGS(product.price, lang)}
                      </span>
                    </div>

                    <p className="text-[13px] text-[#5C5A55] mt-2 leading-relaxed">
                      {product.materialLabel[lang]} · {t.weightPrefix}{' '}
                      {product.weightGrams} {t.weightUnit} ·{' '}
                      <span className="tabular-nums">
                        {product.dimensions.lensWidth} □{' '}
                        {product.dimensions.bridge} — {product.dimensions.temple}
                      </span>
                    </p>
                  </div>

                  {/* Color swatches + Card Actions */}
                  <div className="pt-4 border-t border-[#E7E5DE] flex flex-wrap items-center justify-between gap-4">
                    <div className="flex items-center gap-2 text-[12px] text-[#5C5A55]">
                      <div className="flex items-center gap-1.5">
                        {product.finishes.map((finish) => (
                          <span
                            key={finish.id}
                            title={finish.name[lang]}
                            className="w-3.5 h-3.5 rounded-full border border-[#141413]/20 inline-block"
                            style={{ backgroundColor: finish.swatchHex }}
                          />
                        ))}
                      </div>
                      <span>{t.shadesLabel(product.finishes.length)}</span>
                    </div>

                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => onSelectProduct(product)}
                        className="px-3.5 py-2 text-[13px] font-medium text-[#141413] border border-[#DFDDD6] hover:border-[#141413] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        {t.chooseLens}
                      </button>
                      <button
                        type="button"
                        onClick={() => onQuickAdd(product)}
                        className="px-4 py-2 text-[13px] font-medium bg-[#141413] text-[#FAF9F6] hover:bg-[#2C2B29] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                      >
                        {t.addToCart}
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
