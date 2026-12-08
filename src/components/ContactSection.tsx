import { useState, FormEvent } from 'react';
import { Clock, MapPin, MessageCircle, Phone, CheckCircle2, ArrowUpRight } from 'lucide-react';
import { BRAND_INFO, buildWhatsAppUrl } from '../utils/whatsapp';

export function ContactSection() {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [occasion, setOccasion] = useState('Signature Gift Bouquet');
  const [notes, setNotes] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const message = [
      `Hello ${BRAND_INFO.name}, I have a bespoke floral inquiry:`,
      `• Name: ${name || 'Valued Client'}`,
      `• Contact: ${phone || 'Not provided'}`,
      `• Occasion / Style: ${occasion}`,
      notes.trim() ? `• Notes: ${notes.trim()}` : '',
    ]
      .filter(Boolean)
      .join('\n');

    setSubmitted(true);
    const url = buildWhatsAppUrl(message);
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section
      id="contact"
      className="bg-[#F8F6F0] py-20 sm:py-24 lg:py-28 border-b border-[#173D32]/10"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left: Atelier Details, WhatsApp, Call & Location */}
          <div className="lg:col-span-6 space-y-8">
            <div>
              <p className="text-[11px] tracking-[0.24em] uppercase text-[#B69A65] font-medium mb-3">
                Visit &amp; Concierge
              </p>
              <h2 className="font-editorial text-4xl sm:text-5xl leading-[1.08] font-normal text-[#173D32]">
                {BRAND_INFO.name}
              </h2>
              <p className="mt-4 text-sm sm:text-base text-[#173D32]/80 max-w-md leading-relaxed">
                Speak directly with our floral directors for same-day Lahore delivery, private
                atelier pickups, or bespoke wedding styling.
              </p>
            </div>

            {/* Structured Contact Details */}
            <div className="border-t border-[#173D32]/12 divide-y divide-[#173D32]/12">
              <div className="py-5 flex items-start gap-4">
                <Phone className="h-5 w-5 text-[#B69A65] shrink-0 mt-0.5" strokeWidth={1.5} />
                <div>
                  <p className="text-[11px] tracking-[0.18em] uppercase text-[#173D32]/60 mb-1">
                    Direct Telephone &amp; WhatsApp
                  </p>
                  <a
                    href={`tel:${BRAND_INFO.phoneTel}`}
                    className="font-editorial text-2xl text-[#173D32] hover:text-[#B69A65] transition-colors tabular-nums"
                  >
                    {BRAND_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="py-5 flex items-start gap-4">
                <MapPin className="h-5 w-5 text-[#B69A65] shrink-0 mt-0.5" strokeWidth={1.5} />
                <div>
                  <p className="text-[11px] tracking-[0.18em] uppercase text-[#173D32]/60 mb-1">
                    Lahore Atelier Address
                  </p>
                  <p className="text-base text-[#173D32] leading-relaxed">
                    {BRAND_INFO.address}
                  </p>
                  <a
                    href={BRAND_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 text-xs tracking-[0.14em] uppercase text-[#B69A65] hover:text-[#173D32] transition-colors"
                  >
                    <span>Open in Google Maps</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>

              <div className="py-5 flex items-start gap-4">
                <Clock className="h-5 w-5 text-[#B69A65] shrink-0 mt-0.5" strokeWidth={1.5} />
                <div>
                  <p className="text-[11px] tracking-[0.18em] uppercase text-[#173D32]/60 mb-1">
                    Studio Hours
                  </p>
                  <p className="text-base text-[#173D32] tabular-nums">
                    {BRAND_INFO.hours}
                  </p>
                </div>
              </div>
            </div>

            {/* Direct Action Buttons: WhatsApp & Call */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href={buildWhatsAppUrl(
                  `Hello ${BRAND_INFO.name}, I would like to place a floral order.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 bg-[#173D32] text-[#F8F6F0] text-xs font-medium tracking-[0.16em] uppercase hover:bg-[#0F2B23] transition-colors whitespace-nowrap"
              >
                <MessageCircle className="h-4 w-4" strokeWidth={1.5} />
                <span>Order on WhatsApp</span>
              </a>

              <a
                href={`tel:${BRAND_INFO.phoneTel}`}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-4 bg-white border border-[#173D32]/25 text-[#173D32] text-xs font-medium tracking-[0.16em] uppercase hover:border-[#173D32] transition-colors whitespace-nowrap"
              >
                <Phone className="h-4 w-4" strokeWidth={1.5} />
                <span>Call {BRAND_INFO.phoneDisplay}</span>
              </a>
            </div>
          </div>

          {/* Right: Bespoke Atelier Concierge Form */}
          <div className="lg:col-span-6 bg-white border border-[#173D32]/10 p-6 sm:p-10 lg:p-12">
            <p className="text-[11px] tracking-[0.24em] uppercase text-[#B69A65] font-medium mb-2">
              Bespoke Concierge
            </p>
            <h3 className="font-editorial text-3xl text-[#173D32] mb-6">
              Commission a Custom Arrangement
            </h3>

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-[11px] tracking-[0.14em] uppercase text-[#173D32]/70 mb-2"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Amina Khan"
                    className="w-full px-4 py-3 bg-[#F8F6F0] border border-[#173D32]/15 text-sm text-[#173D32] placeholder:text-[#173D32]/40"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-[11px] tracking-[0.14em] uppercase text-[#173D32]/70 mb-2"
                  >
                    Phone / WhatsApp
                  </label>
                  <input
                    id="contact-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="03XX XXXXXXX"
                    className="w-full px-4 py-3 bg-[#F8F6F0] border border-[#173D32]/15 text-sm text-[#173D32] tabular-nums placeholder:text-[#173D32]/40"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-occasion"
                  className="block text-[11px] tracking-[0.14em] uppercase text-[#173D32]/70 mb-2"
                >
                  Occasion or Floral Style
                </label>
                <select
                  id="contact-occasion"
                  value={occasion}
                  onChange={(e) => setOccasion(e.target.value)}
                  className="w-full px-4 py-3 bg-[#F8F6F0] border border-[#173D32]/15 text-sm text-[#173D32]"
                >
                  <option value="Signature Gift Bouquet">Signature Gift Bouquet</option>
                  <option value="Romantic Roses">Romantic Roses</option>
                  <option value="Wedding & Nikkah Styling">Wedding &amp; Nikkah Styling</option>
                  <option value="Anniversary Arrangement">Anniversary Arrangement</option>
                  <option value="Birthday & Celebrations">Birthday &amp; Celebrations</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-notes"
                  className="block text-[11px] tracking-[0.14em] uppercase text-[#173D32]/70 mb-2"
                >
                  Palette, Stems &amp; Delivery Notes
                </label>
                <textarea
                  id="contact-notes"
                  rows={4}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Preferred blooms, delivery neighborhood in Lahore, or handwritten card message..."
                  className="w-full px-4 py-3 bg-[#F8F6F0] border border-[#173D32]/15 text-sm text-[#173D32] placeholder:text-[#173D32]/40 resize-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-4 px-6 bg-[#173D32] text-[#F8F6F0] text-xs font-medium tracking-[0.18em] uppercase hover:bg-[#0F2B23] transition-colors cursor-pointer"
              >
                Send Inquiry via WhatsApp
              </button>

              {submitted && (
                <div className="flex items-center gap-2 text-xs text-[#173D32] bg-[#E9D5D0]/45 px-4 py-3 border border-[#B69A65]/40">
                  <CheckCircle2 className="h-4 w-4 text-[#173D32] shrink-0" />
                  <span>
                    WhatsApp concierge opened with your bespoke inquiry. You may also call{' '}
                    {BRAND_INFO.phoneDisplay} directly.
                  </span>
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
