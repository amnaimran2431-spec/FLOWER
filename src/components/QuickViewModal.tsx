import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageCircle, ShoppingBag, X } from 'lucide-react';
import { Product, SizeTier } from '../types/floral';
import {
  buildSingleProductWhatsAppMessage,
  buildWhatsAppUrl,
  formatPKR,
  getTierPrice,
} from '../utils/whatsapp';
import { FloralImage } from './FloralImage';

interface QuickViewModalProps {
  product: Product | null;
  customBasePrice?: number;
  onClose: () => void;
  onAddToBag: (product: Product, tier: SizeTier, unitPrice: number) => void;
}

const SIZE_TIERS: SizeTier[] = ['Classic', 'Grand', 'Atelier Reserve'];

export function QuickViewModal({
  product,
  customBasePrice,
  onClose,
  onAddToBag,
}: QuickViewModalProps) {
  const [selectedTier, setSelectedTier] = useState<SizeTier>('Classic');

  if (!product) return null;

  const basePrice = customBasePrice ?? product.price;
  const activePrice = getTierPrice(basePrice, selectedTier);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 bg-[#0F2B23]/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.97, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.97, y: 12 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
          onClick={(e) => e.stopPropagation()}
          role="dialog"
          aria-modal="true"
          aria-label={product.name}
          className="bg-[#F8F6F0] max-w-4xl w-full grid grid-cols-1 md:grid-cols-12 border border-[#173D32]/15 overflow-hidden my-auto"
        >
          {/* Left Image */}
          <div className="md:col-span-6 aspect-[3/4] bg-white">
            <FloralImage
              src={product.image}
              alt={`${product.name} studio detail`}
              className={`w-full h-full object-cover ${
                product.imagePosition || 'object-center'
              }`}
            />
          </div>

          {/* Right Contiguous Purchase Module */}
          <div className="md:col-span-6 p-6 sm:p-8 lg:p-10 flex flex-col justify-between bg-[#F8F6F0]">
            <div>
              <div className="flex items-start justify-between gap-4">
                <p className="text-[11px] tracking-[0.18em] uppercase text-[#B69A65]">
                  {product.category} · {product.stemCount}
                </p>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close product quick view"
                  className="p-1 text-[#173D32]/65 hover:text-[#173D32] cursor-pointer"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <h2 className="font-editorial text-3xl sm:text-4xl text-[#173D32] mt-2">
                {product.name}
              </h2>
              <p className="text-xs tracking-[0.1em] uppercase text-[#173D32]/65 mt-1">
                {product.subtitle}
              </p>

              <p className="mt-4 text-2xl font-medium tabular-nums text-[#173D32]">
                {formatPKR(activePrice)}
              </p>

              <p className="mt-4 text-sm text-[#173D32]/80 leading-relaxed">
                {product.description}
              </p>

              {/* Botanical Stems */}
              <div className="mt-5 pt-4 border-t border-[#173D32]/12">
                <p className="text-[11px] tracking-[0.16em] uppercase text-[#173D32]/60 mb-2">
                  Botanical Composition
                </p>
                <p className="text-xs text-[#173D32]/85 leading-relaxed">
                  {product.stems.join(' · ')}
                </p>
              </div>

              {/* Size Tier Selector */}
              <div className="mt-5">
                <p className="text-[11px] tracking-[0.16em] uppercase text-[#173D32]/60 mb-2">
                  Select Presentation Size
                </p>
                <div className="grid grid-cols-3 gap-2">
                  {SIZE_TIERS.map((tier) => (
                    <button
                      key={tier}
                      type="button"
                      onClick={() => setSelectedTier(tier)}
                      className={`py-2.5 px-2 text-[11px] tracking-[0.08em] uppercase border transition-colors cursor-pointer ${
                        selectedTier === tier
                          ? 'bg-[#173D32] text-[#F8F6F0] border-[#173D32]'
                          : 'bg-white text-[#173D32] border-[#173D32]/20 hover:border-[#173D32]'
                      }`}
                    >
                      {tier}
                    </button>
                  ))}
                </div>
              </div>

              {/* Care Note */}
              <p className="mt-4 text-xs text-[#173D32]/70 leading-relaxed">
                <strong className="font-medium text-[#173D32]">Atelier Care:</strong>{' '}
                {product.careNote}
              </p>
            </div>

            {/* Purchase Actions */}
            <div className="mt-8 pt-5 border-t border-[#173D32]/12 space-y-2.5">
              <button
                type="button"
                onClick={() => {
                  onAddToBag(product, selectedTier, activePrice);
                  onClose();
                }}
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 bg-[#173D32] text-[#F8F6F0] text-xs font-medium tracking-[0.16em] uppercase hover:bg-[#0F2B23] transition-colors cursor-pointer"
              >
                <ShoppingBag className="h-4 w-4" strokeWidth={1.5} />
                <span>Add to Bag — {formatPKR(activePrice)}</span>
              </button>

              <a
                href={buildWhatsAppUrl(
                  buildSingleProductWhatsAppMessage(
                    product.name,
                    selectedTier,
                    activePrice
                  )
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-6 bg-white border border-[#173D32]/25 text-[#173D32] text-xs font-medium tracking-[0.16em] uppercase hover:border-[#173D32] transition-colors"
              >
                <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
                <span>Order Instantly via WhatsApp</span>
              </a>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}
