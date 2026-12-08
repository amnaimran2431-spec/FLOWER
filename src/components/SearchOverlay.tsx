import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Search, X } from 'lucide-react';
import { Product } from '../types/floral';
import { formatPKR } from '../utils/whatsapp';
import { FloralImage } from './FloralImage';

interface SearchOverlayProps {
  isOpen: boolean;
  products: Product[];
  customPrices: Record<string, number>;
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
  onApplySearch: (query: string) => void;
}

export function SearchOverlay({
  isOpen,
  products,
  customPrices,
  onClose,
  onSelectProduct,
  onApplySearch,
}: SearchOverlayProps) {
  const [query, setQuery] = useState('');

  const matches = products.filter((p) => {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return (
      p.name.toLowerCase().includes(q) ||
      p.subtitle.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.stems.some((s) => s.toLowerCase().includes(q)) ||
      p.occasions.some((o) => o.toLowerCase().includes(q))
    );
  });

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onApplySearch(query);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-[#0F2B23]/65 backdrop-blur-xs flex items-start justify-center pt-16 sm:pt-24 px-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl bg-[#F8F6F0] border border-[#173D32]/15 p-6 sm:p-8"
          >
            <form onSubmit={handleSubmit} className="flex items-center gap-3 pb-4 border-b border-[#173D32]/20">
              <Search className="h-5 w-5 text-[#173D32]/60 shrink-0" />
              <input
                type="text"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search roses, peonies, wedding, birthday, or bouquet name..."
                className="flex-1 bg-transparent text-base text-[#173D32] placeholder:text-[#173D32]/45 focus:outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className="p-1.5 text-[#173D32]/65 hover:text-[#173D32] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </form>

            <div className="mt-5 max-h-80 overflow-y-auto divide-y divide-[#173D32]/10">
              {matches.slice(0, 6).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    onClose();
                    onSelectProduct(item);
                  }}
                  className="w-full py-3 flex items-center justify-between gap-4 text-left hover:bg-white/70 px-2 transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-3.5 min-w-0">
                    <div className="w-12 h-14 bg-white shrink-0 overflow-hidden">
                      <FloralImage
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <p className="font-editorial text-xl text-[#173D32] truncate">
                        {item.name}
                      </p>
                      <p className="text-[11px] tracking-[0.12em] uppercase text-[#173D32]/60 truncate">
                        {item.category} · {item.stemCount}
                      </p>
                    </div>
                  </div>

                  <span className="text-sm font-medium tabular-nums text-[#173D32] shrink-0">
                    {formatPKR(customPrices[item.id] ?? item.price)}
                  </span>
                </button>
              ))}

              {matches.length === 0 && (
                <p className="py-8 text-center text-sm text-[#173D32]/70">
                  No arrangements matched &ldquo;{query}&rdquo;.
                </p>
              )}
            </div>

            {query.trim() && matches.length > 0 && (
              <div className="mt-4 pt-4 border-t border-[#173D32]/12 flex justify-end">
                <button
                  type="button"
                  onClick={() => {
                    onApplySearch(query);
                    onClose();
                  }}
                  className="px-5 py-2.5 bg-[#173D32] text-[#F8F6F0] text-xs tracking-[0.16em] uppercase cursor-pointer"
                >
                  Filter Collection by &ldquo;{query}&rdquo;
                </button>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
