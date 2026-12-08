import { useState, FormEvent } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  CheckCircle2,
  MessageCircle,
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
  X,
} from 'lucide-react';
import { CartItem, OrderReceipt } from '../types/floral';
import {
  BRAND_INFO,
  buildCartWhatsAppMessage,
  buildWhatsAppUrl,
  formatPKR,
} from '../utils/whatsapp';
import { FloralImage } from './FloralImage';

interface BagDrawerProps {
  isOpen: boolean;
  items: CartItem[];
  onClose: () => void;
  onUpdateQty: (productId: string, sizeTier: string, delta: number) => void;
  onRemoveItem: (productId: string, sizeTier: string) => void;
  onClearBag: () => void;
}

export function BagDrawer({
  isOpen,
  items,
  onClose,
  onUpdateQty,
  onRemoveItem,
  onClearBag,
}: BagDrawerProps) {
  const [giftNote, setGiftNote] = useState('');
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerAddress, setCustomerAddress] = useState('');
  const [deliveryDate, setDeliveryDate] = useState('Same-Day / Tomorrow');
  const [paymentMethod, setPaymentMethod] = useState<'Cash on Delivery' | 'Atelier Pickup'>(
    'Cash on Delivery'
  );
  const [receipt, setReceipt] = useState<OrderReceipt | null>(null);

  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const complimentaryDeliveryThreshold = 15000;
  const deliveryFee = subtotal >= complimentaryDeliveryThreshold || subtotal === 0 ? 0 : 800;
  const grandTotal = subtotal + deliveryFee;

  const handleConfirmOrder = (e: FormEvent) => {
    e.preventDefault();
    const orderNum = `TFT-${Math.floor(1000 + Math.random() * 9000)}`;
    setReceipt({
      orderNumber: orderNum,
      customerName,
      phone: customerPhone,
      address:
        paymentMethod === 'Atelier Pickup'
          ? BRAND_INFO.address
          : customerAddress,
      deliveryDate,
      giftNote,
      items: [...items],
      total: grandTotal,
      paymentMethod,
    });
    onClearBag();
    setCheckoutOpen(false);
  };

  const resetAndClose = () => {
    setReceipt(null);
    setCheckoutOpen(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-[#0F2B23]/60 backdrop-blur-xs flex justify-end"
          onClick={resetAndClose}
        >
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            aria-label="Shopping Bag"
            className="w-full max-w-md bg-[#F8F6F0] h-full flex flex-col border-l border-[#173D32]/15"
          >
            {/* Header */}
            <div className="px-6 py-5 bg-white border-b border-[#173D32]/10 flex items-center justify-between">
              <div>
                <p className="text-[10px] tracking-[0.22em] uppercase text-[#B69A65]">
                  THE FLOWERS TOWN
                </p>
                <h2 className="font-editorial text-2xl text-[#173D32] mt-0.5">
                  {receipt ? 'Order Confirmed' : 'Your Floral Bag'}
                </h2>
              </div>
              <button
                type="button"
                onClick={resetAndClose}
                aria-label="Close shopping bag"
                className="p-2 text-[#173D32]/70 hover:text-[#173D32] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-6">
              {receipt ? (
                <div className="bg-white border border-[#173D32]/12 p-6 space-y-5">
                  <div className="flex items-center gap-3 text-[#173D32]">
                    <CheckCircle2 className="h-6 w-6 text-[#B69A65] shrink-0" />
                    <div>
                      <p className="text-xs tracking-[0.16em] uppercase text-[#B69A65]">
                        {receipt.orderNumber}
                      </p>
                      <h3 className="font-editorial text-2xl text-[#173D32]">
                        Preparing Your Blooms
                      </h3>
                    </div>
                  </div>

                  <div className="text-xs text-[#173D32]/80 space-y-1.5 border-t border-b border-[#173D32]/10 py-4">
                    <p>
                      <strong>Recipient:</strong> {receipt.customerName}
                    </p>
                    <p className="tabular-nums">
                      <strong>Phone:</strong> {receipt.phone}
                    </p>
                    <p>
                      <strong>Fulfillment:</strong> {receipt.paymentMethod}
                    </p>
                    <p>
                      <strong>Address:</strong> {receipt.address}
                    </p>
                    <p>
                      <strong>Schedule:</strong> {receipt.deliveryDate}
                    </p>
                    {receipt.giftNote && (
                      <p>
                        <strong>Card Note:</strong> &ldquo;{receipt.giftNote}&rdquo;
                      </p>
                    )}
                  </div>

                  <div className="space-y-2 text-xs">
                    {receipt.items.map((it) => (
                      <div
                        key={`${it.product.id}-${it.sizeTier}`}
                        className="flex justify-between gap-2 text-[#173D32]"
                      >
                        <span>
                          {it.product.name} ({it.sizeTier}) × {it.quantity}
                        </span>
                        <span className="tabular-nums font-medium">
                          {formatPKR(it.unitPrice * it.quantity)}
                        </span>
                      </div>
                    ))}
                    <div className="pt-2 border-t border-[#173D32]/10 flex justify-between font-medium text-sm text-[#173D32]">
                      <span>Total ({receipt.paymentMethod})</span>
                      <span className="tabular-nums">{formatPKR(receipt.total)}</span>
                    </div>
                  </div>

                  <a
                    href={buildWhatsAppUrl(
                      `Hello ${BRAND_INFO.name}, I placed order ${receipt.orderNumber} for ${receipt.customerName} (${formatPKR(receipt.total)}).`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-4 bg-[#173D32] text-[#F8F6F0] text-xs tracking-[0.16em] uppercase hover:bg-[#0F2B23] transition-colors"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Share Receipt on WhatsApp</span>
                  </a>
                </div>
              ) : items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-16">
                  <ShoppingBag
                    className="h-10 w-10 text-[#B69A65] mb-4"
                    strokeWidth={1.25}
                  />
                  <p className="font-editorial text-2xl text-[#173D32] mb-2">
                    Your bag is currently empty
                  </p>
                  <p className="text-sm text-[#173D32]/70 max-w-xs mb-6">
                    Explore our signature bouquets, velvet roses, and sculptural
                    centerpieces.
                  </p>
                  <button
                    type="button"
                    onClick={resetAndClose}
                    className="px-6 py-3 bg-[#173D32] text-[#F8F6F0] text-xs tracking-[0.16em] uppercase cursor-pointer"
                  >
                    Continue Browsing
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  {/* Cart Items */}
                  <div className="space-y-4">
                    {items.map((item) => (
                      <div
                        key={`${item.product.id}-${item.sizeTier}`}
                        className="bg-white border border-[#173D32]/10 p-3.5 flex gap-3.5"
                      >
                        <div className="w-20 aspect-[3/4] bg-[#F8F6F0] shrink-0 overflow-hidden">
                          <FloralImage
                            src={item.product.image}
                            alt={item.product.name}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="flex-1 min-w-0 flex flex-col justify-between">
                          <div>
                            <div className="flex items-start justify-between gap-2">
                              <h3 className="font-editorial text-lg text-[#173D32] truncate">
                                {item.product.name}
                              </h3>
                              <button
                                type="button"
                                onClick={() =>
                                  onRemoveItem(item.product.id, item.sizeTier)
                                }
                                aria-label={`Remove ${item.product.name}`}
                                className="text-[#173D32]/40 hover:text-[#173D32] cursor-pointer"
                              >
                                <Trash2 className="h-3.5 w-3.5" />
                              </button>
                            </div>
                            <p className="text-[11px] tracking-[0.1em] uppercase text-[#173D32]/60">
                              {item.sizeTier} Edition
                            </p>
                          </div>

                          <div className="mt-3 flex items-center justify-between gap-2">
                            <div className="inline-flex items-center border border-[#173D32]/20">
                              <button
                                type="button"
                                onClick={() =>
                                  onUpdateQty(item.product.id, item.sizeTier, -1)
                                }
                                aria-label="Decrease quantity"
                                className="p-1.5 text-[#173D32] hover:bg-[#F8F6F0] cursor-pointer"
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span className="px-3 text-xs font-medium tabular-nums">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  onUpdateQty(item.product.id, item.sizeTier, 1)
                                }
                                aria-label="Increase quantity"
                                className="p-1.5 text-[#173D32] hover:bg-[#F8F6F0] cursor-pointer"
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>

                            <span className="text-sm font-medium tabular-nums text-[#173D32]">
                              {formatPKR(item.unitPrice * item.quantity)}
                            </span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Complimentary Card Message */}
                  <div>
                    <label
                      htmlFor="bag-gift-note"
                      className="block text-[11px] tracking-[0.14em] uppercase text-[#173D32]/70 mb-2"
                    >
                      Complimentary Handwritten Card Note
                    </label>
                    <textarea
                      id="bag-gift-note"
                      rows={2}
                      value={giftNote}
                      onChange={(e) => setGiftNote(e.target.value)}
                      placeholder="Write a personal note for our calligrapher..."
                      className="w-full px-3.5 py-2.5 bg-white border border-[#173D32]/15 text-xs text-[#173D32] placeholder:text-[#173D32]/40 resize-none"
                    />
                  </div>

                  {/* Optional COD / Pickup Verification Form */}
                  {checkoutOpen && (
                    <form
                      id="bag-checkout-form"
                      onSubmit={handleConfirmOrder}
                      className="bg-white border border-[#173D32]/15 p-4 space-y-3"
                    >
                      <p className="text-[11px] tracking-[0.16em] uppercase text-[#B69A65]">
                        Delivery &amp; Verification
                      </p>

                      <div className="grid grid-cols-2 gap-2">
                        {(['Cash on Delivery', 'Atelier Pickup'] as const).map(
                          (method) => (
                            <button
                              key={method}
                              type="button"
                              onClick={() => setPaymentMethod(method)}
                              className={`py-2 px-2 text-[11px] uppercase tracking-[0.08em] border cursor-pointer ${
                                paymentMethod === method
                                  ? 'bg-[#173D32] text-[#F8F6F0] border-[#173D32]'
                                  : 'bg-[#F8F6F0] text-[#173D32] border-[#173D32]/15'
                              }`}
                            >
                              {method}
                            </button>
                          )
                        )}
                      </div>

                      <input
                        type="text"
                        required
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="Recipient Full Name"
                        className="w-full px-3 py-2 bg-[#F8F6F0] border border-[#173D32]/15 text-xs"
                      />
                      <input
                        type="tel"
                        required
                        value={customerPhone}
                        onChange={(e) => setCustomerPhone(e.target.value)}
                        placeholder="Phone Number (e.g. 03XX XXXXXXX)"
                        className="w-full px-3 py-2 bg-[#F8F6F0] border border-[#173D32]/15 text-xs tabular-nums"
                      />
                      {paymentMethod === 'Cash on Delivery' && (
                        <input
                          type="text"
                          required
                          value={customerAddress}
                          onChange={(e) => setCustomerAddress(e.target.value)}
                          placeholder="Full Delivery Address & Area (Lahore)"
                          className="w-full px-3 py-2 bg-[#F8F6F0] border border-[#173D32]/15 text-xs"
                        />
                      )}
                      <input
                        type="text"
                        value={deliveryDate}
                        onChange={(e) => setDeliveryDate(e.target.value)}
                        placeholder="Preferred Delivery Date & Time"
                        className="w-full px-3 py-2 bg-[#F8F6F0] border border-[#173D32]/15 text-xs"
                      />
                    </form>
                  )}
                </div>
              )}
            </div>

            {/* Footer Actions */}
            {!receipt && items.length > 0 && (
              <div className="px-6 py-5 bg-white border-t border-[#173D32]/10 space-y-3">
                <div className="space-y-1.5 text-xs text-[#173D32]/80">
                  <div className="flex justify-between">
                    <span>Subtotal</span>
                    <span className="tabular-nums">{formatPKR(subtotal)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>
                      Lahore Courier (Free over {formatPKR(complimentaryDeliveryThreshold)})
                    </span>
                    <span className="tabular-nums">
                      {deliveryFee === 0 ? 'Complimentary' : formatPKR(deliveryFee)}
                    </span>
                  </div>
                  <div className="pt-2 border-t border-[#173D32]/10 flex justify-between text-sm font-medium text-[#173D32]">
                    <span>Total</span>
                    <span className="tabular-nums">{formatPKR(grandTotal)}</span>
                  </div>
                </div>

                <a
                  href={buildWhatsAppUrl(
                    buildCartWhatsAppMessage(items, grandTotal, giftNote, {
                      name: customerName,
                      phone: customerPhone,
                      address: customerAddress,
                      deliveryDate,
                    })
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 bg-[#173D32] text-[#F8F6F0] text-xs font-medium tracking-[0.16em] uppercase hover:bg-[#0F2B23] transition-colors"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Complete Order via WhatsApp</span>
                </a>

                {checkoutOpen ? (
                  <button
                    type="submit"
                    form="bag-checkout-form"
                    className="w-full py-3 px-5 border border-[#173D32] text-[#173D32] text-xs font-medium tracking-[0.16em] uppercase hover:bg-[#173D32] hover:text-[#F8F6F0] transition-colors cursor-pointer"
                  >
                    Confirm {paymentMethod} Order
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setCheckoutOpen(true)}
                    className="w-full py-3 px-5 border border-[#173D32]/30 text-[#173D32] text-xs font-medium tracking-[0.16em] uppercase hover:border-[#173D32] transition-colors cursor-pointer"
                  >
                    Checkout with Cash on Delivery / Pickup
                  </button>
                )}
              </div>
            )}
          </motion.aside>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
