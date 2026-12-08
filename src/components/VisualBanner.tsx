import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { EDITORIAL_IMAGES } from '../data/flowers';
import { FloralImage } from './FloralImage';

interface VisualBannerProps {
  onOrderInstallation: () => void;
}

export function VisualBanner({ onOrderInstallation }: VisualBannerProps) {
  return (
    <section className="relative w-full h-[500px] sm:h-[580px] lg:h-[660px] overflow-hidden bg-[#173D32]">
      <FloralImage
        src={EDITORIAL_IMAGES.cinematicBanner}
        alt="Cinematic architectural salon floral installation with cascading white phalaenopsis orchids and garden roses in golden hour light"
        className="w-full h-full object-cover object-center"
      />

      {/* Measured contrast scrim for guaranteed WCAG AA legibility */}
      <div className="absolute inset-0 bg-gradient-to-t from-[#0F2B23]/80 via-[#173D32]/45 to-[#0F2B23]/40" />

      <div className="absolute inset-0 max-w-[1440px] mx-auto px-6 sm:px-10 lg:px-16 flex flex-col items-center justify-center text-center text-[#F8F6F0]">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-4xl"
        >
          <p className="text-[11px] sm:text-xs tracking-[0.28em] uppercase text-[#E9D5D0] mb-5">
            Atelier Installations &amp; Gifting
          </p>
          <h2 className="font-editorial text-4xl sm:text-5xl lg:text-[4.25rem] leading-[1.06] tracking-[0.02em] font-normal uppercase text-[#F8F6F0]">
            LET BEAUTY BLOOM IN EVERY MOMENT.
          </h2>
          <p className="mt-5 text-sm sm:text-base text-[#F8F6F0]/85 max-w-xl mx-auto leading-relaxed">
            Private residences, intimate Nikkah ceremonies, and milestone celebrations dressed
            with living botanical architecture.
          </p>
          <div className="mt-8">
            <button
              type="button"
              onClick={onOrderInstallation}
              className="inline-flex items-center gap-3 px-8 py-4 bg-[#F8F6F0] text-[#173D32] text-xs font-medium tracking-[0.18em] uppercase hover:bg-[#B69A65] hover:text-white transition-colors duration-200 cursor-pointer"
            >
              <span>Request Bespoke Florals</span>
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
