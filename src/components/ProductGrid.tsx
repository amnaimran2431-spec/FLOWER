import { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Eye, Pencil, RotateCcw, ShoppingBag, X } from 'lucide-react';
import { CollectionCategory, OccasionType, Product } from '../types/floral';
import { formatPKR } from '../utils/whatsapp';
import { FloralImage } from './FloralImage';

interface ProductGridProps {
  products: Product[];
  selectedCategory: CollectionCategory;
  selectedOccasion: OccasionType | 'All';
  searchQuery: string;
  customPrices: Record<string, number>;
  onSelectCategory: (cat: CollectionCategory) => void;
  onClearOccasion: () => void;
  onClearSearch: () => void;
  onUpdatePrice: (productId: string, newPrice: number) => void;
  onResetPrices: () => void;
  onQuickView: (product: Product) => void;
  onAddToBag: (product: Product) => void;
}

const CATEGORIES: CollectionCategory[] = [
  'All',
  'Signature Bouquets',
  'Romantic Roses',
  'Celebration Flowers',
  'Luxury Arrangements',
];

export function ProductGrid({
  products,
  selectedCategory,
  selectedOccasion,
  searchQuery,
  customPrices,
  onSelectCategory,
  onClearOccasion,
  onClearSearch,
  onUpdatePrice,
  onResetPrices,
  onQuickView,
  onAddToBag,
}: ProductGridProps) {
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draftPrice, setDraftPrice] = useState<string>('');
  const [justAddedId, setJustAddedId] = useState<string | null>(null);

  const hasCustomPrices = Object.keys(customPrices).length > 0;

  const filteredProducts = products.filter((p) => {
    const matchesCategory =
      selectedCategory === 'All' || p.category === selectedCategory;
    const matchesOccasion =
      selectedOccasion === 'All' || p.occasions.includes(selectedOccasion);
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.subtitle.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.stems.some((s) => s.toLowerCase().includes(q));
    return matchesCategory && matchesOccasion && matchesSearch;
  });

  const startEditing = (product: Product) => {
    const current = customPrices[product.id] ?? product.price;
    setEditingId(product.id);
    setDraftPrice(String(current));
  };

  const commitEdit = (productId: string) => {
    const parsed = Number(draftPrice.replace(/[^0-9]/g, ''));
    if (!Number.isNaN(parsed) && parsed >= 500) {
      onUpdatePrice(productId, parsed);
    }
    setEditingId(null);
  };

  const handleAdd = (product: Product) => {
    onAddToBag(product);
    setJustAddedId(product.id);
    setTimeout(() => {
      setJustAddedId((curr) => (curr === product.id ? null : curr));
    }, 1200);
  };

  return (
    <section
      id="bestsellers"
      className="bg-[#F8F6F0] py-20 sm:py-24 lg:py-28 border-b border-[#173D32]/10"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header & Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 pb-8 border-b border-[#173D32]/12">
          <div>
            <p className="text-[11px] tracking-[0.24em] uppercase text-[#B69A65] font-medium mb-3">
              Curated Selection
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl leading-[1.08] font-normal text-[#173D32]">
              Bestseller Collection
            </h2>
          </div>

          {/* Interactive Category Filter Controls */}
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => onSelectCategory(cat)}
                  className={`px-3.5 py-2 text-xs tracking-[0.12em] uppercase transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer border ${
                    active
                      ? 'bg-[#173D32] text-[#F8F6F0] border-[#173D32]'
                      : 'bg-white text-[#173D32]/80 border-[#173D32]/15 hover:border-[#173D32]/40 hover:text-[#173D32]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Active Occasion / Search / Price Reset Strip */}
        {(selectedOccasion !== 'All' || searchQuery.trim() || hasCustomPrices) && (
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4 text-xs text-[#173D32]/80">
            <div className="flex flex-wrap items-center gap-4">
              {selectedOccasion !== 'All' && (
                <button
                  type="button"
                  onClick={onClearOccasion}
                  className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.12em] text-[#173D32] underline underline-offset-4 cursor-pointer"
                >
                  <span>Occasion: {selectedOccasion}</span>
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
              {searchQuery.trim() && (
                <button
                  type="button"
                  onClick={onClearSearch}
                  className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.12em] text-[#173D32] underline underline-offset-4 cursor-pointer"
                >
                  <span>Search: &ldquo;{searchQuery}&rdquo;</span>
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            {hasCustomPrices && (
              <button
                type="button"
                onClick={onResetPrices}
                className="inline-flex items-center gap-1.5 text-xs tracking-[0.12em] uppercase text-[#B69A65] hover:text-[#173D32] transition-colors cursor-pointer"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span>Reset Custom Prices</span>
              </button>
            )}
          </div>
        )}

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="bg-white border border-[#173D32]/10 py-16 px-6 text-center">
            <p className="font-editorial text-3xl text-[#173D32] mb-2">
              No matching arrangements found
            </p>
            <p className="text-sm text-[#173D32]/70 mb-6">
              Try clearing your filters or inquire via WhatsApp for a bespoke creation.
            </p>
            <button
              type="button"
              onClick={() => {
                onSelectCategory('All');
                onClearOccasion();
                onClearSearch();
              }}
              className="px-6 py-3 bg-[#173D32] text-[#F8F6F0] text-xs tracking-[0.16em] uppercase cursor-pointer"
            >
              Show All Arrangements
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {filteredProducts.map((product, idx) => {
              const displayPrice = customPrices[product.id] ?? product.price;
              const isEditing = editingId === product.id;
              const isAdded = justAddedId === product.id;

              return (
                <motion.article
                  key={product.id}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.1 }}
                  transition={{
                    duration: 0.5,
                    delay: (idx % 4) * 0.06,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="group bg-white border border-[#173D32]/10 flex flex-col justify-between transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <div>
                    {/* Product Photograph */}
                    <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#F8F6F0]">
                      <FloralImage
                        src={product.image}
                        alt={`${product.name} — ${product.subtitle}`}
                        className={`w-full h-full object-cover ${
                          product.imagePosition || 'object-center'
                        } transition-transform duration-700 ease-out group-hover:scale-105 cursor-pointer`}
                      />
                      <button
                        type="button"
                        onClick={() => onQuickView(product)}
                        aria-label={`Quick view ${product.name}`}
                        className="absolute inset-0 bg-[#173D32]/0 group-hover:bg-[#173D32]/10 transition-colors duration-200 cursor-pointer"
                      />
                    </div>

                    {/* Product Metadata & Editable Price */}
                    <div className="p-5 pb-4">
                      <div className="flex items-center gap-2 text-[11px] tracking-[0.12em] uppercase text-[#173D32]/60 mb-1.5">
                        <span className="truncate">{product.category}</span>
                        <span aria-hidden="true">·</span>
                        <span className="whitespace-nowrap">{product.stemCount}</span>
                      </div>

                      <h3 className="font-editorial text-2xl font-normal text-[#173D32] leading-snug">
                        {product.name}
                      </h3>
                      <p className="text-xs text-[#173D32]/70 mt-0.5 truncate">
                        {product.subtitle}
                      </p>

                      {/* Editable Price Control */}
                      <div className="mt-3 flex items-center justify-between gap-2 min-h-[32px]">
                        {isEditing ? (
                          <form
                            onSubmit={(e) => {
                              e.preventDefault();
                              commitEdit(product.id);
                            }}
                            className="flex items-center gap-1.5 w-full"
                          >
                            <span className="text-xs font-medium text-[#173D32]/70">
                              PKR
                            </span>
                            <input
                              type="number"
                              min={500}
                              step={100}
                              value={draftPrice}
                              onChange={(e) => setDraftPrice(e.target.value)}
                              aria-label={`Edit price for ${product.name}`}
                              autoFocus
                              className="w-24 px-2 py-1 text-sm tabular-nums border border-[#173D32]/30 bg-[#F8F6F0] text-[#173D32]"
                            />
                            <button
                              type="submit"
                              aria-label="Save price"
                              className="p-1.5 bg-[#173D32] text-[#F8F6F0] cursor-pointer"
                            >
                              <Check className="h-3.5 w-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={() => setEditingId(null)}
                              aria-label="Cancel price edit"
                              className="p-1.5 border border-[#173D32]/20 text-[#173D32] cursor-pointer"
                            >
                              <X className="h-3.5 w-3.5" />
                            </button>
                          </form>
                        ) : (
                          <div className="flex items-center gap-2">
                            <span className="text-[15px] font-medium tabular-nums text-[#173D32]">
                              {formatPKR(displayPrice)}
                            </span>
                            <button
                              type="button"
                              onClick={() => startEditing(product)}
                              title="Edit price"
                              aria-label={`Edit price for ${product.name}`}
                              className="p-1 text-[#173D32]/40 hover:text-[#B69A65] transition-colors cursor-pointer"
                            >
                              <Pencil className="h-3.5 w-3.5" strokeWidth={1.5} />
                            </button>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Card Actions: Quick View & Add to Bag */}
                  <div className="px-5 pb-5 pt-2 grid grid-cols-2 gap-2.5">
                    <button
                      type="button"
                      onClick={() => onQuickView(product)}
                      className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 border border-[#173D32]/25 text-[#173D32] text-[11px] font-medium tracking-[0.14em] uppercase hover:border-[#173D32] transition-colors whitespace-nowrap cursor-pointer"
                    >
                      <Eye className="h-3.5 w-3.5" strokeWidth={1.5} />
                      <span>Quick View</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => handleAdd(product)}
                      className={`inline-flex items-center justify-center gap-1.5 py-2.5 px-3 text-[11px] font-medium tracking-[0.14em] uppercase transition-colors whitespace-nowrap cursor-pointer ${
                        isAdded
                          ? 'bg-[#B69A65] text-white'
                          : 'bg-[#173D32] text-[#F8F6F0] hover:bg-[#0F2B23]'
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="h-3.5 w-3.5" strokeWidth={1.75} />
                          <span>Added</span>
                        </>
                      ) : (
                        <>
                          <ShoppingBag className="h-3.5 w-3.5" strokeWidth={1.5} />
                          <span>Add to Bag</span>
                        </>
                      )}
                    </button>
                  </div>
                </motion.article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
