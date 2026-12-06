import { useEffect, useState } from 'react';
import { Check, X } from 'lucide-react';
import {
  EyewearProduct,
  FrameFinish,
  LENS_OPTIONS,
  LensOption,
  SUN_LENS_OPTIONS,
  formatKGS,
} from '../data/catalog';
import { Language, TRANSLATIONS } from '../i18n/translations';
import { MediaImage } from './MediaImage';

interface ProductModalProps {
  lang: Language;
  product: EyewearProduct | null;
  onClose: () => void;
  onAddToCart: (
    product: EyewearProduct,
    finish: FrameFinish,
    lens: LensOption
  ) => void;
}

export function ProductModal({
  lang,
  product,
  onClose,
  onAddToCart,
}: ProductModalProps) {
  const [selectedFinishId, setSelectedFinishId] = useState('');
  const [selectedLensId, setSelectedLensId] = useState('');
  const t = TRANSLATIONS[lang].pdp;
  const colT = TRANSLATIONS[lang].collection;

  useEffect(() => {
    if (product) {
      setSelectedFinishId(product.finishes[0]?.id || '');
      const lensList =
        product.category === 'sun' ? SUN_LENS_OPTIONS : LENS_OPTIONS;
      setSelectedLensId(lensList[0].id);
    }
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const lensList = product.category === 'sun' ? SUN_LENS_OPTIONS : LENS_OPTIONS;
  const currentFinish =
    product.finishes.find((f) => f.id === selectedFinishId) ||
    product.finishes[0];
  const currentLens =
    lensList.find((l) => l.id === selectedLensId) || lensList[0];
  const totalPrice = product.price + currentLens.priceDelta;

  const handleConfirm = () => {
    onAddToCart(product, currentFinish, currentLens);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#141413]/55 p-4 sm:p-6 overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl bg-[#FAF9F6] border border-[#DFDDD6] shadow-xl overflow-hidden my-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label={t.closeAria}
          className="absolute right-4 top-4 z-10 w-10 h-10 flex items-center justify-center bg-[#FAF9F6]/90 border border-[#DFDDD6] text-[#141413] hover:bg-[#ECEAE4] transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left: Product Image & Technical Specs */}
          <div className="lg:col-span-6 bg-[#ECEAE4] flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#DFDDD6]">
            <div className="aspect-[4/3] w-full overflow-hidden">
              <MediaImage
                src={product.image}
                alt={`${product.brand} ${product.name}`}
                fallbackTitle={product.name}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="p-6 grid grid-cols-3 gap-4 border-t border-[#DFDDD6] bg-[#F6F5F2] text-[12px]">
              <div>
                <span className="block text-[#5C5A55]">{t.geometry}</span>
                <span className="font-semibold text-[#141413] tabular-nums mt-0.5 block">
                  {product.dimensions.lensWidth} □ {product.dimensions.bridge} —{' '}
                  {product.dimensions.temple}
                </span>
              </div>
              <div>
                <span className="block text-[#5C5A55]">{t.weight}</span>
                <span className="font-semibold text-[#141413] tabular-nums mt-0.5 block">
                  {product.weightGrams} {colT.weightUnit}
                </span>
              </div>
              <div>
                <span className="block text-[#5C5A55]">{t.fit}</span>
                <span className="font-semibold text-[#141413] mt-0.5 block">
                  {product.faceFit[lang]}
                </span>
              </div>
            </div>
          </div>

          {/* Right: Contiguous Purchase & Lens Configurator */}
          <div className="lg:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-6">
            <div className="space-y-5">
              <div>
                <p className="text-[12px] uppercase tracking-[0.12em] text-[#5C5A55]">
                  {product.brand} · {product.origin[lang]} · {product.sku}
                </p>
                <div className="flex items-baseline justify-between gap-4 mt-1.5">
                  <h3
                    id="pdp-title"
                    className="font-display text-3xl font-normal text-[#141413]"
                  >
                    {product.name}
                  </h3>
                  <span className="text-[18px] font-semibold text-[#141413] tabular-nums whitespace-nowrap shrink-0">
                    {formatKGS(totalPrice, lang)}
                  </span>
                </div>
                <p className="text-[14px] leading-[1.6] text-[#4A4945] mt-3">
                  {product.description[lang]}
                </p>
              </div>

              {/* Finish Selector */}
              <div className="pt-4 border-t border-[#E7E5DE]">
                <p className="text-[12px] font-medium text-[#5C5A55] mb-2.5">
                  {t.finishLabel}{' '}
                  <span className="text-[#141413]">
                    {currentFinish.name[lang]}
                  </span>
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {product.finishes.map((finish) => {
                    const isSelected = finish.id === currentFinish.id;
                    return (
                      <button
                        key={finish.id}
                        type="button"
                        onClick={() => setSelectedFinishId(finish.id)}
                        className={`inline-flex items-center gap-2 px-3.5 py-2 text-[13px] border transition-colors cursor-pointer ${
                          isSelected
                            ? 'border-[#141413] bg-[#ECEAE4] text-[#141413] font-medium'
                            : 'border-[#DFDDD6] text-[#5C5A55] hover:border-[#141413]'
                        }`}
                      >
                        <span
                          className="w-3.5 h-3.5 rounded-full border border-[#141413]/20"
                          style={{ backgroundColor: finish.swatchHex }}
                        />
                        <span>{finish.name[lang]}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* ZEISS Lens Option Selector */}
              <div className="pt-4 border-t border-[#E7E5DE]">
                <p className="text-[12px] font-medium text-[#5C5A55] mb-2.5">
                  {t.lensConfigLabel}
                </p>
                <div className="space-y-2">
                  {lensList.map((lens) => {
                    const isSelected = lens.id === currentLens.id;
                    return (
                      <button
                        key={lens.id}
                        type="button"
                        onClick={() => setSelectedLensId(lens.id)}
                        className={`w-full text-left p-3.5 border transition-colors cursor-pointer flex items-start justify-between gap-3 ${
                          isSelected
                            ? 'border-[#141413] bg-[#F6F5F2]'
                            : 'border-[#DFDDD6] hover:border-[#8C6D46]'
                        }`}
                      >
                        <div className="flex items-start gap-2.5">
                          <span
                            className={`mt-0.5 w-4 h-4 border flex items-center justify-center shrink-0 ${
                              isSelected
                                ? 'border-[#141413] bg-[#141413] text-[#FAF9F6]'
                                : 'border-[#CFCBC2]'
                            }`}
                          >
                            {isSelected && <Check className="w-3 h-3" />}
                          </span>
                          <div>
                            <p className="text-[13px] font-medium text-[#141413]">
                              {lens.name[lang]}
                            </p>
                            <p className="text-[12px] text-[#5C5A55] mt-0.5">
                              {lens.subtitle[lang]}
                            </p>
                          </div>
                        </div>
                        <span className="text-[13px] font-medium text-[#141413] tabular-nums whitespace-nowrap shrink-0">
                          {lens.priceDelta === 0
                            ? t.included
                            : `+${formatKGS(lens.priceDelta, lang)}`}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#DFDDD6] flex flex-col gap-2.5">
              <button
                type="button"
                onClick={handleConfirm}
                className="w-full py-3.5 bg-[#141413] text-[#FAF9F6] text-[14px] font-medium hover:bg-[#2C2B29] transition-colors cursor-pointer"
              >
                {t.addToCartPrefix} — {formatKGS(totalPrice, lang)}
              </button>
              <p className="text-[12px] text-center text-[#5C5A55]">
                {t.deliveryNote}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
