import { CartItem, SizeTier } from '../types/floral';

export const BRAND_INFO = {
  name: 'THE FLOWERS TOWN',
  phoneDisplay: '0347 3091455',
  phoneTel: '+923473091455',
  whatsappNumber: '923473091455',
  address: 'Sagianwala Bypass, 1, Shahdara Town, Lahore, 54000, Pakistan.',
  city: 'Lahore, Pakistan',
  hours: 'Daily · 9:00 AM – 10:00 PM',
  instagramHandle: '@theflowerstown.pk',
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Sagianwala+Bypass+1+Shahdara+Town+Lahore+54000+Pakistan',
};

export const SIZE_TIER_MULTIPLIER: Record<SizeTier, number> = {
  Classic: 1,
  Grand: 1.35,
  'Atelier Reserve': 1.75,
};

export function formatPKR(amount: number): string {
  return `PKR ${Math.round(amount).toLocaleString('en-PK')}`;
}

export function getTierPrice(basePrice: number, tier: SizeTier): number {
  const raw = basePrice * SIZE_TIER_MULTIPLIER[tier];
  return Math.round(raw / 100) * 100;
}

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${BRAND_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export function buildSingleProductWhatsAppMessage(
  productName: string,
  tier: SizeTier,
  price: number,
  giftNote?: string
): string {
  const lines = [
    `Hello ${BRAND_INFO.name}, I would like to place an order:`,
    `• Arrangement: ${productName} (${tier})`,
    `• Listed Price: ${formatPKR(price)}`,
  ];
  if (giftNote && giftNote.trim().length > 0) {
    lines.push(`• Gift Card Message: "${giftNote.trim()}"`);
  }
  lines.push('Please confirm availability and delivery timing in Lahore.');
  return lines.join('\n');
}

export function buildCartWhatsAppMessage(
  items: CartItem[],
  total: number,
  giftNote: string,
  customerDetails?: { name: string; phone: string; address: string; deliveryDate: string }
): string {
  const lines = [`Hello ${BRAND_INFO.name}, I would like to order the following curated florals:`];
  items.forEach((item, idx) => {
    lines.push(
      `${idx + 1}. ${item.product.name} — ${item.sizeTier} × ${item.quantity} (${formatPKR(
        item.unitPrice * item.quantity
      )})`
    );
  });
  lines.push(`Subtotal: ${formatPKR(total)}`);
  if (giftNote.trim()) {
    lines.push(`Gift Card Message: "${giftNote.trim()}"`);
  }
  if (customerDetails && customerDetails.name.trim()) {
    lines.push(`Recipient / Client: ${customerDetails.name.trim()}`);
    if (customerDetails.phone.trim()) lines.push(`Phone: ${customerDetails.phone.trim()}`);
    if (customerDetails.address.trim()) lines.push(`Delivery Address: ${customerDetails.address.trim()}`);
    if (customerDetails.deliveryDate.trim())
      lines.push(`Preferred Date: ${customerDetails.deliveryDate.trim()}`);
  }
  return lines.join('\n');
}
