import React, { useEffect, useState } from 'react';
import { CheckCircle2, ShoppingBag } from 'lucide-react';
import {
  PACKAGING_TIERS,
  PackagingTier,
  Product,
  YarnColor,
} from './data/patamuteData';
import { CartItem, getItemSubtotal } from './types/cart';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { CatalogSection } from './components/CatalogSection';
import { ColorChartSection } from './components/ColorChartSection';
import { SegmentsAndFactorySection } from './components/SegmentsAndFactorySection';
import { ContactFooter } from './components/ContactFooter';
import { ProductModal } from './components/ProductModal';
import { CartDrawer } from './components/CartDrawer';
import { BeforeAfterModal } from './components/BeforeAfterModal';

const CART_STORAGE_KEY = 'patamute_cart_v1';

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore storage errors
    }
    return [];
  });

  const [activeProductModal, setActiveProductModal] = useState<{
    product: Product;
    colorId?: string;
  } | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [comparisonOpen, setComparisonOpen] = useState(false);
  const [highlightedColorId, setHighlightedColorId] = useState('azul-royal');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // ignore storage errors
    }
  }, [cartItems]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 3200);
  };

  const addToCart = (
    product: Product,
    color: YarnColor,
    tier: PackagingTier,
    quantity: number,
  ) => {
    const key = `${product.id}__${color.id}__${tier.id}`;
    setCartItems((prev) => {
      const existing = prev.find((i) => i.key === key);
      if (existing) {
        return prev.map((i) =>
          i.key === key ? { ...i, quantity: i.quantity + quantity } : i,
        );
      }
      return [...prev, { key, product, color, tier, quantity }];
    });
    const label = product.isFixedKit ? product.name : `${product.yarnTitle} ${color.name}`;
    showToast(`${label} adicionado ao seu pedido!`);
  };

  const handleQuickAdd = (product: Product, color: YarnColor, tierId: string) => {
    const tier = PACKAGING_TIERS.find((t) => t.id === tierId) || PACKAGING_TIERS[0];
    addToCart(product, color, tier, 1);
  };

  const handleUpdateQty = (key: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + delta } : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const handleRemoveItem = (key: string) => {
    setCartItems((prev) => prev.filter((item) => item.key !== key));
  };

  const handleSelectColorJump = (colorId: string) => {
    setHighlightedColorId(colorId);
    const el = document.getElementById('cartela');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const totalCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const totalSubtotal = cartItems.reduce((sum, item) => sum + getItemSubtotal(item), 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF8F4] text-[#171928]">
      <Navbar
        cartCount={totalCount}
        cartSubtotal={totalSubtotal}
        onOpenCart={() => setCartOpen(true)}
        onOpenComparison={() => setComparisonOpen(true)}
      />

      <main className="flex-1">
        <Hero onSelectColorJump={handleSelectColorJump} />

        <CatalogSection
          onOpenProduct={(product, colorId) =>
            setActiveProductModal({ product, colorId })
          }
          onQuickAdd={handleQuickAdd}
        />

        <ColorChartSection
          highlightedColorId={highlightedColorId}
          onSelectColor={setHighlightedColorId}
          onConfigureWithColor={(product, colorId) =>
            setActiveProductModal({ product, colorId })
          }
        />

        <SegmentsAndFactorySection
          onOpenProduct={(product) => setActiveProductModal({ product })}
        />

        <ContactFooter />
      </main>

      {/* Product Configurator Modal */}
      <ProductModal
        product={activeProductModal?.product || null}
        initialColorId={activeProductModal?.colorId}
        onClose={() => setActiveProductModal(null)}
        onAddToCart={addToCart}
      />

      {/* Shopping Cart & Checkout Drawer */}
      <CartDrawer
        open={cartOpen}
        items={cartItems}
        onClose={() => setCartOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCartItems([])}
      />

      {/* Sales Pitch: Before vs After 2018 Comparison Modal */}
      <BeforeAfterModal
        open={comparisonOpen}
        onClose={() => setComparisonOpen(false)}
      />

      {/* Live Toast Feedback */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-3 bg-[#14173D] text-white px-4 py-3.5 rounded-2xl shadow-2xl border border-white/15 animate-in fade-in slide-in-from-bottom-4">
          <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
          <span className="text-xs sm:text-sm font-semibold">{toastMessage}</span>
          <button
            type="button"
            onClick={() => {
              setToastMessage(null);
              setCartOpen(true);
            }}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#F6C84C] text-[#14173D] text-xs font-extrabold cursor-pointer ml-1"
          >
            <ShoppingBag className="w-3.5 h-3.5" />
            Ver Pedido
          </button>
        </div>
      )}
    </div>
  );
}
