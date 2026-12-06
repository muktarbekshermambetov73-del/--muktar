import { useEffect, useState } from 'react';
import {
  EyewearProduct,
  FrameFinish,
  LENS_OPTIONS,
  LensOption,
  SUN_LENS_OPTIONS,
} from './data/catalog';
import { Language } from './i18n/translations';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CollectionSection } from './components/CollectionSection';
import { AtelierSection } from './components/AtelierSection';
import { BoutiqueSection } from './components/BoutiqueSection';
import { Footer } from './components/Footer';
import { ProductModal } from './components/ProductModal';
import { CartDrawer, CartItem } from './components/CartDrawer';
import { AppointmentModal } from './components/AppointmentModal';

export default function App() {
  const [lang, setLang] = useState<Language>('ru');
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isAppointmentOpen, setIsAppointmentOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<EyewearProduct | null>(
    null
  );
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  useEffect(() => {
    const handleQuotaExceeded = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    return () => {
      window.removeEventListener('gmp-quota-exceeded', handleQuotaExceeded);
    };
  }, []);

  const addToCart = (
    product: EyewearProduct,
    finish: FrameFinish,
    lens: LensOption
  ) => {
    const itemKey = `${product.id}__${finish.id}__${lens.id}`;
    setCartItems((prev) => {
      const existing = prev.find((entry) => entry.key === itemKey);
      if (existing) {
        return prev.map((entry) =>
          entry.key === itemKey
            ? { ...entry, quantity: entry.quantity + 1 }
            : entry
        );
      }
      return [
        ...prev,
        {
          key: itemKey,
          product,
          finish,
          lens,
          quantity: 1,
        },
      ];
    });
    setIsCartOpen(true);
  };

  const handleQuickAdd = (product: EyewearProduct) => {
    const defaultFinish = product.finishes[0];
    const defaultLens =
      product.category === 'sun' ? SUN_LENS_OPTIONS[0] : LENS_OPTIONS[0];
    addToCart(product, defaultFinish, defaultLens);
  };

  const handleUpdateQuantity = (key: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.key === key
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (key: string) => {
    setCartItems((prev) => prev.filter((item) => item.key !== key));
  };

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen bg-[#F6F5F2] text-[#141413] flex flex-col">
      {mapsQuotaExceeded && (
        <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm">
          <span>
            Google Maps Platform quota reached. If you are the app owner, visit{' '}
            <a
              href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-semibold text-amber-950 hover:text-amber-800"
            >
              maps developer site
            </a>{' '}
            for instructions to update your account.
          </span>
        </div>
      )}

      <Navbar
        lang={lang}
        onChangeLang={setLang}
        cartCount={cartCount}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenAppointment={() => setIsAppointmentOpen(true)}
      />

      <main className="flex-1">
        <Hero
          lang={lang}
          onChangeLang={setLang}
          onOpenAppointment={() => setIsAppointmentOpen(true)}
        />
        <CollectionSection
          lang={lang}
          onSelectProduct={(product) => setSelectedProduct(product)}
          onQuickAdd={handleQuickAdd}
        />
        <AtelierSection
          lang={lang}
          onOpenAppointment={() => setIsAppointmentOpen(true)}
        />
        <BoutiqueSection
          lang={lang}
          onOpenAppointment={() => setIsAppointmentOpen(true)}
        />
      </main>

      <Footer lang={lang} onChangeLang={setLang} />

      <ProductModal
        lang={lang}
        product={selectedProduct}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={addToCart}
      />

      <CartDrawer
        lang={lang}
        isOpen={isCartOpen}
        items={cartItems}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCartItems([])}
      />

      <AppointmentModal
        lang={lang}
        isOpen={isAppointmentOpen}
        onClose={() => setIsAppointmentOpen(false)}
      />
    </div>
  );
}
