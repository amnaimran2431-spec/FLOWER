import { Instagram, MapPin, MessageCircle, Phone } from 'lucide-react';
import { BRAND_INFO, buildWhatsAppUrl } from '../utils/whatsapp';

interface FooterProps {
  onSelectSection: (href: string) => void;
}

export function Footer({ onSelectSection }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#173D32] text-[#F8F6F0]">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 lg:gap-12 pb-14 border-b border-[#F8F6F0]/15">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-5">
            <p className="font-editorial text-2xl sm:text-3xl tracking-[0.14em] uppercase font-normal text-[#F8F6F0]">
              {BRAND_INFO.name}
            </p>
            <p className="text-sm text-[#F8F6F0]/75 max-w-sm leading-relaxed">
              An editorial floral house in Lahore dedicated to thoughtful composition,
              seasonal botanicals, and the quiet luxury of meaningful gifting.
            </p>
            <p className="text-xs tracking-[0.18em] uppercase text-[#B69A65]">
              THE ART OF GIFTING, BEAUTIFULLY.
            </p>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3 space-y-4">
            <p className="text-[11px] tracking-[0.2em] uppercase text-[#B69A65]">
              Explore
            </p>
            <ul className="space-y-2.5 text-sm text-[#F8F6F0]/80">
              {[
                { label: 'Home', href: '#home' },
                { label: 'Featured Collections', href: '#collections' },
                { label: 'Bestsellers', href: '#bestsellers' },
                { label: 'Our Story', href: '#about' },
                { label: 'Seasonal Gallery', href: '#gallery' },
                { label: 'Contact & Visit', href: '#contact' },
              ].map((link) => (
                <li key={link.label}>
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      onSelectSection(link.href);
                    }}
                    className="hover:text-[#B69A65] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Social Column */}
          <div className="md:col-span-4 space-y-4">
            <p className="text-[11px] tracking-[0.2em] uppercase text-[#B69A65]">
              Atelier Concierge
            </p>
            <div className="space-y-3 text-sm text-[#F8F6F0]/80">
              <div className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-[#B69A65] shrink-0 mt-1" strokeWidth={1.5} />
                <span>{BRAND_INFO.address}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-[#B69A65] shrink-0" strokeWidth={1.5} />
                <a
                  href={`tel:${BRAND_INFO.phoneTel}`}
                  className="tabular-nums hover:text-[#B69A65] transition-colors"
                >
                  {BRAND_INFO.phoneDisplay}
                </a>
              </div>
              <p className="text-xs text-[#F8F6F0]/60 pt-1">{BRAND_INFO.hours}</p>
            </div>

            <div className="pt-3 flex items-center gap-4">
              <a
                href={buildWhatsAppUrl(`Hello ${BRAND_INFO.name}, I would like to order.`)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp The Flowers Town"
                className="h-10 w-10 border border-[#F8F6F0]/25 flex items-center justify-center text-[#F8F6F0] hover:border-[#B69A65] hover:text-[#B69A65] transition-colors"
              >
                <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
              </a>
              <a
                href={buildWhatsAppUrl(`Hello ${BRAND_INFO.name}, connecting from Instagram.`)}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram The Flowers Town"
                className="h-10 w-10 border border-[#F8F6F0]/25 flex items-center justify-center text-[#F8F6F0] hover:border-[#B69A65] hover:text-[#B69A65] transition-colors"
              >
                <Instagram className="h-4 w-4" strokeWidth={1.5} />
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Legal Line */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#F8F6F0]/60">
          <p>
            &copy; {year} {BRAND_INFO.name}. All rights reserved.
          </p>
          <p className="tracking-[0.12em] uppercase">
            Sagianwala Bypass, 1, Shahdara Town, Lahore
          </p>
        </div>
      </div>
    </footer>
  );
}
