import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { EDITORIAL_IMAGES } from '../data/flowers';
import { FloralImage } from './FloralImage';

interface HeroSectionProps {
  onExploreCollection: () => void;
  onDiscoverStory: () => void;
}

export function HeroSection({
  onExploreCollection,
  onDiscoverStory,
}: HeroSectionProps) {
  return (
    <section
      id="home"
      className="relative bg-[#F8F6F0] border-b border-[#173D32]/10 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 py-10 sm:py-14 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Editorial Column */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col justify-between py-2 lg:py-8"
          >
            <div className="space-y-6 lg:space-y-8">
              <p className="text-[11px] sm:text-xs tracking-[0.26em] uppercase font-medium text-[#B69A65]">
                THE ART OF FLOWERS
              </p>

              <h1 className="font-editorial text-[2.65rem] sm:text-[3.5rem] lg:text-[4.35rem] xl:text-[4.75rem] leading-[1.03] tracking-[-0.015em] font-normal text-[#173D32] max-w-xl">
                Nature&apos;s Beauty, Arranged With Love.
              </h1>

              <p className="text-base sm:text-lg leading-relaxed text-[#173D32]/80 max-w-md font-normal">
                Discover thoughtfully curated floral arrangements for life&apos;s most
                beautiful moments.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={onExploreCollection}
                  className="inline-flex items-center justify-center gap-3 px-7 py-4 bg-[#173D32] text-[#F8F6F0] text-xs font-medium tracking-[0.18em] uppercase hover:bg-[#0F2B23] transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>EXPLORE COLLECTION</span>
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
                </button>

                <button
                  type="button"
                  onClick={onDiscoverStory}
                  className="inline-flex items-center justify-center px-7 py-4 bg-transparent border border-[#173D32]/30 text-[#173D32] text-xs font-medium tracking-[0.18em] uppercase hover:border-[#173D32] hover:bg-white/60 transition-colors duration-200 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  DISCOVER OUR STORY
                </button>
              </div>
            </div>

            {/* Quiet Unboxed Editorial Provenance Line */}
            <div className="mt-10 lg:mt-14 pt-6 border-t border-[#173D32]/12 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs tracking-[0.14em] uppercase text-[#173D32]/65">
              <span>Shahdara Town, Lahore</span>
              <span aria-hidden="true">·</span>
              <span>Hand-Tied Daily</span>
              <span aria-hidden="true">·</span>
              <span>Bespoke Floral Atelier</span>
            </div>
          </motion.div>

          {/* Right Asymmetrical Studio Bouquet Showcase */}
          <motion.div
            initial={{ opacity: 0, scale: 0.985 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex"
          >
            <div className="relative w-full bg-white p-3 sm:p-4 border border-[#173D32]/10">
              <div className="relative w-full aspect-[4/5] lg:aspect-[3/4] max-h-[680px] overflow-hidden bg-[#F8F6F0]">
                <FloralImage
                  src={EDITORIAL_IMAGES.heroBouquet}
                  alt="Signature luxury bouquet of ivory O'Hara garden roses, blush ranunculus, burgundy scabiosa, and eucalyptus in a travertine vase"
                  loading="eager"
                  className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-[1.02]"
                />
              </div>
              <div className="pt-3 px-1 flex items-center justify-between text-[11px] tracking-[0.16em] uppercase text-[#173D32]/70">
                <span>Jardin d&apos;Ivoire — Atelier No. 01</span>
                <span className="text-[#B69A65]">Lahore Studio</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
