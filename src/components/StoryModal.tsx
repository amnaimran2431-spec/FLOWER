import { motion, AnimatePresence } from 'motion/react';
import { X, ArrowRight } from 'lucide-react';
import { EDITORIAL_IMAGES } from '../data/flowers';
import { BRAND_INFO } from '../utils/whatsapp';
import { FloralImage } from './FloralImage';

interface StoryModalProps {
  isOpen: boolean;
  onClose: () => void;
  onExploreCollection: () => void;
}

export function StoryModal({
  isOpen,
  onClose,
  onExploreCollection,
}: StoryModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-[#0F2B23]/75 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 12 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-[#F8F6F0] max-w-3xl w-full border border-[#173D32]/15 overflow-hidden my-auto"
          >
            <div className="relative h-56 sm:h-72 w-full bg-[#173D32]">
              <FloralImage
                src={EDITORIAL_IMAGES.atelierStory}
                alt="The Flowers Town Atelier"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F2B23]/80 via-[#0F2B23]/25 to-transparent" />
              <button
                type="button"
                onClick={onClose}
                aria-label="Close atelier story"
                className="absolute top-4 right-4 p-2 bg-[#F8F6F0]/90 text-[#173D32] hover:bg-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
              <div className="absolute bottom-6 left-6 right-6 text-[#F8F6F0]">
                <p className="text-[10px] tracking-[0.22em] uppercase text-[#E9D5D0] mb-1">
                  Atelier Journal
                </p>
                <h2 className="font-editorial text-3xl sm:text-4xl font-normal">
                  The House of {BRAND_INFO.name}
                </h2>
              </div>
            </div>

            <div className="p-6 sm:p-10 space-y-5 text-sm sm:text-base text-[#173D32]/85 leading-relaxed">
              <p>
                Founded in Lahore with a devotion to architectural floral design,{' '}
                <strong>{BRAND_INFO.name}</strong> bridges European botanical restraint with
                the warmth of Pakistani hospitality.
              </p>
              <p>
                Every morning at dawn, our florists hand-select garden roses, peonies,
                ranunculus, and fragrant jasmine vines. Before an arrangement ever leaves
                our Shahdara Town studio, each stem is conditioned in cold mineral water and
                wrapped in breathable unbleached linen finished with champagne silk ribbon.
              </p>
              <div className="pt-4 border-t border-[#173D32]/12 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="text-xs text-[#173D32]/70">
                  <p className="uppercase tracking-[0.14em] text-[#B69A65]">
                    Visit Our Studio
                  </p>
                  <p className="mt-1">{BRAND_INFO.address}</p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onExploreCollection();
                  }}
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-[#173D32] text-[#F8F6F0] text-xs tracking-[0.16em] uppercase hover:bg-[#0F2B23] transition-colors shrink-0 cursor-pointer"
                >
                  <span>Browse Collection</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
