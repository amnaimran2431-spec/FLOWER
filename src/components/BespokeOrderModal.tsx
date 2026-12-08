import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { MessageCircle, Phone, X } from 'lucide-react';
import { BRAND_INFO, buildWhatsAppUrl } from '../utils/whatsapp';

interface BespokeOrderModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function BespokeOrderModal({ isOpen, onClose }: BespokeOrderModalProps) {
  const [recipient, setRecipient] = useState('');
  const [occasion, setOccasion] = useState('Anniversary');
  const [palette, setPalette] = useState('Ivory, Blush & Champagne');
  const [deliveryArea, setDeliveryArea] = useState('');
  const [budget, setBudget] = useState('PKR 15,000 – PKR 25,000');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const message = [
      `Hello ${BRAND_INFO.name}, I would like to place a bespoke order:`,
      `• Recipient / Client: ${recipient || 'Not specified'}`,
      `• Occasion: ${occasion}`,
      `• Preferred Palette: ${palette}`,
      `• Estimated Budget: ${budget}`,
      deliveryArea.trim() ? `• Lahore Delivery Area: ${deliveryArea.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    window.open(buildWhatsAppUrl(message), '_blank', 'noopener,noreferrer');
    onClose();
  };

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
            initial={{ opacity: 0, scale: 0.97, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 12 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-[#F8F6F0] max-w-lg w-full border border-[#173D32]/15 p-6 sm:p-8 my-auto"
          >
            <div className="flex items-start justify-between gap-4 pb-5 border-b border-[#173D32]/12">
              <div>
                <p className="text-[11px] tracking-[0.22em] uppercase text-[#B69A65]">
                  Private Floral Concierge
                </p>
                <h2 className="font-editorial text-3xl text-[#173D32] mt-1">
                  Bespoke Order &amp; Styling
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close bespoke order modal"
                className="p-1.5 text-[#173D32]/65 hover:text-[#173D32] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              <div>
                <label className="block text-[11px] tracking-[0.14em] uppercase text-[#173D32]/70 mb-1.5">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  value={recipient}
                  onChange={(e) => setRecipient(e.target.value)}
                  placeholder="Enter your name"
                  className="w-full px-3.5 py-2.5 bg-white border border-[#173D32]/15 text-sm text-[#173D32]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] tracking-[0.14em] uppercase text-[#173D32]/70 mb-1.5">
                    Occasion
                  </label>
                  <select
                    value={occasion}
                    onChange={(e) => setOccasion(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-white border border-[#173D32]/15 text-sm text-[#173D32]"
                  >
                    <option>Birthday</option>
                    <option>Anniversary</option>
                    <option>Wedding / Nikkah</option>
                    <option>Love &amp; Romance</option>
                    <option>Celebrations</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] tracking-[0.14em] uppercase text-[#173D32]/70 mb-1.5">
                    Color Palette
                  </label>
                  <select
                    value={palette}
                    onChange={(e) => setPalette(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-white border border-[#173D32]/15 text-sm text-[#173D32]"
                  >
                    <option>Ivory, Blush &amp; Champagne</option>
                    <option>Velvet Crimson &amp; Forest</option>
                    <option>Monochrome White Orchids</option>
                    <option>Coral Peony &amp; Cream</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-[11px] tracking-[0.14em] uppercase text-[#173D32]/70 mb-1.5">
                    Budget Tier
                  </label>
                  <select
                    value={budget}
                    onChange={(e) => setBudget(e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-white border border-[#173D32]/15 text-sm text-[#173D32]"
                  >
                    <option>PKR 10,000 – PKR 15,000</option>
                    <option>PKR 15,000 – PKR 25,000</option>
                    <option>PKR 25,000 – PKR 45,000</option>
                    <option>PKR 50,000+ (Events &amp; Weddings)</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[11px] tracking-[0.14em] uppercase text-[#173D32]/70 mb-1.5">
                    Lahore Delivery Area
                  </label>
                  <input
                    type="text"
                    value={deliveryArea}
                    onChange={(e) => setDeliveryArea(e.target.value)}
                    placeholder="e.g. Gulberg, DHA, Model Town"
                    className="w-full px-3.5 py-2.5 bg-white border border-[#173D32]/15 text-sm text-[#173D32]"
                  />
                </div>
              </div>

              <div className="pt-3 flex flex-col sm:flex-row gap-3">
                <button
                  type="submit"
                  className="flex-1 inline-flex items-center justify-center gap-2 py-3.5 px-5 bg-[#173D32] text-[#F8F6F0] text-xs font-medium tracking-[0.16em] uppercase hover:bg-[#0F2B23] transition-colors cursor-pointer"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Send on WhatsApp</span>
                </button>
                <a
                  href={`tel:${BRAND_INFO.phoneTel}`}
                  className="inline-flex items-center justify-center gap-2 py-3.5 px-5 bg-white border border-[#173D32]/25 text-[#173D32] text-xs font-medium tracking-[0.16em] uppercase hover:border-[#173D32] transition-colors"
                >
                  <Phone className="h-4 w-4" />
                  <span>Call Studio</span>
                </a>
              </div>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
