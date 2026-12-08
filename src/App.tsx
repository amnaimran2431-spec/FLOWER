import { useEffect, useState } from 'react';
import { PRODUCTS } from './data/flowers';
import {
  CartItem,
  CollectionCategory,
  OccasionType,
  Product,
  SizeTier,
} from './types/floral';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { FeaturedCollections } from './components/FeaturedCollections';
import { ProductGrid } from './components/ProductGrid';
import { BrandStory } from './components/BrandStory';
import { VisualBanner } from './components/VisualBanner';
import { OccasionCollection } from './components/OccasionCollection';
import { InstagramGallery } from './components/InstagramGallery';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { BagDrawer } from './components/BagDrawer';
import { QuickViewModal } from './components/QuickViewModal';
import { SearchOverlay } from './components/SearchOverlay';
import { StoryModal } from './components/StoryModal';
import { BespokeOrderModal } from './components/BespokeOrderModal';

const STORAGE_CART_KEY = 'tft_shopping_bag_v1';
const STORAGE_PRICES_KEY = 'tft_custom_prices_v1';

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState<CollectionCategory>('All');
  const [selectedOccasion, setSelectedOccasion] = useState<OccasionType | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');

  const [customPrices, setCustomPrices] = useState<Record<string, number>>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_PRICES_KEY);
      return saved ? JSON.parse(saved) : {};
    } catch {
      return {};
    }
  });

  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_CART_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [bagOpen, setBagOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [storyOpen, setStoryOpen] = useState(false);
  const [orderModalOpen, setOrderModalOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_CART_KEY, JSON.stringify(cartItems));
    } catch {
      // ignore storage quota errors
    }
  }, [cartItems]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_PRICES_KEY, JSON.stringify(customPrices));
    } catch {
      // ignore storage quota errors
    }
  }, [customPrices]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setBagOpen(false);
        setSearchOpen(false);
        setStoryOpen(false);
        setOrderModalOpen(false);
        setQuickViewProduct(null);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const scrollToSection = (selector: string) => {
    const el = document.querySelector(selector);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSelectFeaturedCategory = (category: Exclude<CollectionCategory, 'All'>) => {
    setSelectedCategory(category);
    setSelectedOccasion('All');
    scrollToSection('#bestsellers');
  };

  const handleSelectOccasion = (occasion: OccasionType) => {
    setSelectedOccasion(occasion);
    setSelectedCategory('All');
    scrollToSection('#bestsellers');
  };

  const handleUpdatePrice = (productId: string, newPrice: number) => {
    setCustomPrices((prev) => ({ ...prev, [productId]: newPrice }));
    setCartItems((prev) =>
      prev.map((item) =>
        item.product.id === productId && item.sizeTier === 'Classic'
          ? { ...item, unitPrice: newPrice }
          : item
      )
    );
  };

  const handleResetPrices = () => {
    setCustomPrices({});
  };

  const handleAddToBag = (
    product: Product,
    sizeTier: SizeTier = 'Classic',
    unitPrice?: number
  ) => {
    const priceToUse = unitPrice ?? customPrices[product.id] ?? product.price;
    setCartItems((prev) => {
      const existing = prev.find(
        (item) => item.product.id === product.id && item.sizeTier === sizeTier
      );
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id && item.sizeTier === sizeTier
            ? { ...item, quantity: item.quantity + 1, unitPrice: priceToUse }
            : item
        );
      }
      return [...prev, { product, sizeTier, unitPrice: priceToUse, quantity: 1 }];
    });
  };

  const handleUpdateQty = (productId: string, sizeTier: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.product.id === productId && item.sizeTier === sizeTier
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (productId: string, sizeTier: string) => {
    setCartItems((prev) =>
      prev.filter(
        (item) => !(item.product.id === productId && item.sizeTier === sizeTier)
      )
    );
  };

  const totalBagCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#F8F6F0] text-[#173D32]">
      <Navbar
        bagCount={totalBagCount}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenBag={() => setBagOpen(true)}
        onOpenOrderModal={() => setOrderModalOpen(true)}
      />

      <main className="flex-1">
        <HeroSection
          onExploreCollection={() => scrollToSection('#collections')}
          onDiscoverStory={() => scrollToSection('#about')}
        />

        <FeaturedCollections onSelectCategory={handleSelectFeaturedCategory} />

        <ProductGrid
          products={PRODUCTS}
          selectedCategory={selectedCategory}
          selectedOccasion={selectedOccasion}
          searchQuery={searchQuery}
          customPrices={customPrices}
          onSelectCategory={setSelectedCategory}
          onClearOccasion={() => setSelectedOccasion('All')}
          onClearSearch={() => setSearchQuery('')}
          onUpdatePrice={handleUpdatePrice}
          onResetPrices={handleResetPrices}
          onQuickView={(product) => setQuickViewProduct(product)}
          onAddToBag={(product) => handleAddToBag(product)}
        />

        <BrandStory onDiscoverMore={() => setStoryOpen(true)} />

        <VisualBanner onOrderInstallation={() => setOrderModalOpen(true)} />

        <OccasionCollection onSelectOccasion={handleSelectOccasion} />

        <InstagramGallery />

        <ContactSection />
      </main>

      <Footer onSelectSection={scrollToSection} />

      {/* Interactive Modals & Drawers */}
      <BagDrawer
        isOpen={bagOpen}
        items={cartItems}
        onClose={() => setBagOpen(false)}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveItem}
        onClearBag={() => setCartItems([])}
      />

      <QuickViewModal
        product={quickViewProduct}
        customBasePrice={
          quickViewProduct ? customPrices[quickViewProduct.id] : undefined
        }
        onClose={() => setQuickViewProduct(null)}
        onAddToBag={(product, tier, price) => {
          handleAddToBag(product, tier, price);
          setBagOpen(true);
        }}
      />

      <SearchOverlay
        isOpen={searchOpen}
        products={PRODUCTS}
        customPrices={customPrices}
        onClose={() => setSearchOpen(false)}
        onSelectProduct={(product) => setQuickViewProduct(product)}
        onApplySearch={(q) => {
          setSearchQuery(q);
          scrollToSection('#bestsellers');
        }}
      />

      <StoryModal
        isOpen={storyOpen}
        onClose={() => setStoryOpen(false)}
        onExploreCollection={() => scrollToSection('#bestsellers')}
      />

      <BespokeOrderModal
        isOpen={orderModalOpen}
        onClose={() => setOrderModalOpen(false)}
      />
    </div>
  );
}
