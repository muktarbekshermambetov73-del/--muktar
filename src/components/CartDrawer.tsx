import { useEffect, useState } from 'react';
import { CheckCircle2, Minus, Plus, Trash2, X } from 'lucide-react';
import {
  EyewearProduct,
  FrameFinish,
  LensOption,
  formatKGS,
} from '../data/catalog';
import { Language, TRANSLATIONS } from '../i18n/translations';
import { MediaImage } from './MediaImage';

export interface CartItem {
  key: string;
  product: EyewearProduct;
  finish: FrameFinish;
  lens: LensOption;
  quantity: number;
}

interface CartDrawerProps {
  lang: Language;
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQuantity: (key: string, delta: number) => void;
  onRemoveItem: (key: string) => void;
  onClearCart: () => void;
}

export function CartDrawer({
  lang,
  isOpen,
  items,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
}: CartDrawerProps) {
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [deliveryMethod, setDeliveryMethod] = useState<'courier' | 'boutique'>(
    'boutique'
  );
  const [address, setAddress] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<{
    orderNumber: string;
    total: number;
    method: 'courier' | 'boutique';
    name: string;
  } | null>(null);

  const t = TRANSLATIONS[lang].cart;

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const subtotal = items.reduce(
    (sum, item) =>
      sum + (item.product.price + item.lens.priceDelta) * item.quantity,
    0
  );

  const handleCheckout = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || phone.trim().length < 7) {
      setErrorMsg(t.errorContact);
      return;
    }
    if (deliveryMethod === 'courier' && !address.trim()) {
      setErrorMsg(t.errorAddress);
      return;
    }

    setErrorMsg('');
    const orderNumber = `VR-${Math.floor(2040 + Math.random() * 900)}`;
    setConfirmedOrder({
      orderNumber,
      total: subtotal,
      method: deliveryMethod,
      name: customerName.trim(),
    });
    onClearCart();
  };

  const handleResetClose = () => {
    setConfirmedOrder(null);
    setErrorMsg('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-[#141413]/50"
      role="dialog"
      aria-modal="true"
      aria-label={t.dialogAria}
      onClick={handleResetClose}
    >
      <div
        className="w-full max-w-md bg-[#FAF9F6] h-full flex flex-col border-l border-[#DFDDD6] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#DFDDD6] flex items-center justify-between">
          <div>
            <h2 className="font-display text-2xl font-normal text-[#141413]">
              {t.title}
            </h2>
            <p className="text-[12px] text-[#5C5A55] mt-0.5">{t.subtitle}</p>
          </div>
          <button
            type="button"
            onClick={handleResetClose}
            aria-label={t.closeAria}
            className="w-10 h-10 flex items-center justify-center text-[#141413] hover:bg-[#ECEAE4] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {confirmedOrder ? (
            <div className="py-10 space-y-5">
              <CheckCircle2 className="w-9 h-9 text-[#1F3A2E] stroke-[1.5]" />
              <div>
                <p className="text-[12px] uppercase tracking-[0.12em] text-[#5C5A55]">
                  {t.orderConfirmed(confirmedOrder.orderNumber)}
                </p>
                <h3 className="font-display text-3xl text-[#141413] mt-1">
                  {t.thankYou(confirmedOrder.name)}
                </h3>
              </div>
              <p className="text-[14px] leading-relaxed text-[#4A4945]">
                {confirmedOrder.method === 'boutique'
                  ? t.confirmedBoutiqueNote
                  : t.confirmedCourierNote}
              </p>
              <div className="p-4 bg-[#F6F5F2] border border-[#DFDDD6] flex items-center justify-between text-[14px]">
                <span className="text-[#5C5A55]">{t.amountDue}</span>
                <span className="font-semibold text-[#141413] tabular-nums">
                  {formatKGS(confirmedOrder.total, lang)}
                </span>
              </div>
              <button
                type="button"
                onClick={handleResetClose}
                className="w-full py-3 bg-[#141413] text-[#FAF9F6] text-[14px] font-medium hover:bg-[#2C2B29] transition-colors cursor-pointer"
              >
                {t.backToCollection}
              </button>
            </div>
          ) : items.length === 0 ? (
            <div className="py-16 text-center space-y-3">
              <p className="font-display text-2xl text-[#141413]">
                {t.emptyTitle}
              </p>
              <p className="text-[14px] text-[#5C5A55]">{t.emptySubtitle}</p>
            </div>
          ) : (
            <div className="space-y-6">
              {/* Items */}
              <div className="divide-y divide-[#E7E5DE]">
                {items.map((item) => {
                  const unitPrice = item.product.price + item.lens.priceDelta;
                  return (
                    <div key={item.key} className="py-4 first:pt-0 flex gap-4">
                      <div className="w-24 h-20 bg-[#ECEAE4] border border-[#DFDDD6] shrink-0 overflow-hidden">
                        <MediaImage
                          src={item.product.image}
                          alt={item.product.name}
                          fallbackTitle={item.product.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="text-[14px] font-semibold text-[#141413] truncate">
                            {item.product.name}
                          </h3>
                          <button
                            type="button"
                            onClick={() => onRemoveItem(item.key)}
                            aria-label={t.removeAria(item.product.name)}
                            className="text-[#5C5A55] hover:text-[#141413] p-1 cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                        <p className="text-[12px] text-[#5C5A55]">
                          {item.finish.name[lang]}
                        </p>
                        <p className="text-[12px] text-[#5C5A55] mt-0.5">
                          {item.lens.name[lang]}
                        </p>

                        <div className="mt-3 flex items-center justify-between">
                          <div className="inline-flex items-center border border-[#DFDDD6]">
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(item.key, -1)}
                              aria-label={t.decreaseAria}
                              className="w-7 h-7 flex items-center justify-center text-[#141413] hover:bg-[#ECEAE4] cursor-pointer"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="px-2.5 text-[12px] font-medium tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() => onUpdateQuantity(item.key, 1)}
                              aria-label={t.increaseAria}
                              className="w-7 h-7 flex items-center justify-center text-[#141413] hover:bg-[#ECEAE4] cursor-pointer"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          <span className="text-[14px] font-semibold text-[#141413] tabular-nums">
                            {formatKGS(unitPrice * item.quantity, lang)}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Checkout Form */}
              <form
                id="checkout-form"
                onSubmit={handleCheckout}
                className="pt-5 border-t border-[#DFDDD6] space-y-4"
              >
                <p className="text-[13px] font-semibold text-[#141413]">
                  {t.checkoutTitle}
                </p>

                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setDeliveryMethod('boutique')}
                    className={`py-2.5 px-3 text-[12px] font-medium border text-center cursor-pointer transition-colors ${
                      deliveryMethod === 'boutique'
                        ? 'border-[#141413] bg-[#ECEAE4] text-[#141413]'
                        : 'border-[#DFDDD6] text-[#5C5A55]'
                    }`}
                  >
                    {t.methodBoutique}
                  </button>
                  <button
                    type="button"
                    onClick={() => setDeliveryMethod('courier')}
                    className={`py-2.5 px-3 text-[12px] font-medium border text-center cursor-pointer transition-colors ${
                      deliveryMethod === 'courier'
                        ? 'border-[#141413] bg-[#ECEAE4] text-[#141413]'
                        : 'border-[#DFDDD6] text-[#5C5A55]'
                    }`}
                  >
                    {t.methodCourier}
                  </button>
                </div>

                <div>
                  <label className="block text-[12px] text-[#5C5A55] mb-1">
                    {t.nameLabel}
                  </label>
                  <input
                    type="text"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder={t.namePlaceholder}
                    className="w-full px-3.5 py-2.5 text-[13px] bg-[#F6F5F2] border border-[#DFDDD6] text-[#141413] focus:outline-none focus:border-[#141413]"
                  />
                </div>

                <div>
                  <label className="block text-[12px] text-[#5C5A55] mb-1">
                    {t.phoneLabel}
                  </label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+996 555 000 000"
                    className="w-full px-3.5 py-2.5 text-[13px] bg-[#F6F5F2] border border-[#DFDDD6] text-[#141413] focus:outline-none focus:border-[#141413] tabular-nums"
                  />
                </div>

                {deliveryMethod === 'courier' && (
                  <div>
                    <label className="block text-[12px] text-[#5C5A55] mb-1">
                      {t.addressLabel}
                    </label>
                    <input
                      type="text"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder={t.addressPlaceholder}
                      className="w-full px-3.5 py-2.5 text-[13px] bg-[#F6F5F2] border border-[#DFDDD6] text-[#141413] focus:outline-none focus:border-[#141413]"
                    />
                  </div>
                )}

                {errorMsg && (
                  <p className="text-[12px] text-[#9A3412]">{errorMsg}</p>
                )}
              </form>
            </div>
          )}
        </div>

        {/* Footer Totals */}
        {items.length > 0 && !confirmedOrder && (
          <div className="px-6 py-5 border-t border-[#DFDDD6] bg-[#F6F5F2] space-y-4">
            <div className="flex items-center justify-between text-[14px]">
              <span className="text-[#5C5A55]">{t.total}</span>
              <span className="text-[18px] font-semibold text-[#141413] tabular-nums">
                {formatKGS(subtotal, lang)}
              </span>
            </div>
            <button
              type="submit"
              form="checkout-form"
              className="w-full py-3.5 bg-[#141413] text-[#FAF9F6] text-[14px] font-medium hover:bg-[#2C2B29] transition-colors cursor-pointer"
            >
              {deliveryMethod === 'boutique'
                ? t.submitBoutique
                : t.submitCourier}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
