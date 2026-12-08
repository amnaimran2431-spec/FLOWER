import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { EDITORIAL_IMAGES } from '../data/flowers';
import { FloralImage } from './FloralImage';

interface BrandStoryProps {
  onDiscoverMore: () => void;
}

export function BrandStory({ onDiscoverMore }: BrandStoryProps) {
  return (
    <section
      id="about"
      className="bg-white border-b border-[#173D32]/10 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* Left: Full-Bleed Atelier Craftsmanship Photography */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7 }}
          className="lg:col-span-6 relative min-h-[380px] sm:min-h-[480px] lg:min-h-[600px] bg-[#F8F6F0] overflow-hidden"
        >
          <FloralImage
            src={EDITORIAL_IMAGES.atelierStory}
            alt="Florist hands tying champagne silk ribbon around white garden roses and olive branches at The Flowers Town atelier"
            className="w-full h-full object-cover object-center lg:absolute lg:inset-0 transition-transform duration-700 hover:scale-[1.02]"
          />
        </motion.div>

        {/* Right: Editorial Brand Introduction */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6 flex flex-col justify-center px-6 py-16 sm:px-12 lg:px-20 lg:py-24 bg-white"
        >
          <p className="text-[11px] tracking-[0.26em] uppercase text-[#B69A65] font-medium mb-4">
            Our Atelier Philosophy
          </p>

          <h2 className="font-editorial text-4xl sm:text-5xl lg:text-[3.4rem] leading-[1.08] font-normal text-[#173D32] mb-6 max-w-lg">
            More Than Flowers. A Feeling.
          </h2>

          <div className="space-y-4 text-sm sm:text-base leading-relaxed text-[#173D32]/80 max-w-lg">
            <p>
              At THE FLOWERS TOWN, every stem is treated as a quiet gesture of permanence.
              From our sunlit design bench in Shahdara Town, Lahore, we compose botanical
              arrangements that favor organic movement, rare petal textures, and unhurried
              refinement over fleeting excess.
            </p>
            <p>
              Each bouquet is conditioned in chilled mountain-pure hydration, dressed in
              unbleached linen and raw champagne silk, and delivered with the intimacy of a
              handwritten letter.
            </p>
          </div>

          {/* Minimal Editorial Pillar Line */}
          <div className="mt-8 pt-8 border-t border-[#173D32]/12 grid grid-cols-3 gap-4 max-w-lg">
            <div>
              <p className="font-editorial text-2xl sm:text-3xl text-[#173D32] tabular-nums">
                48h
              </p>
              <p className="text-[11px] tracking-[0.12em] uppercase text-[#173D32]/65 mt-1">
                Stem Conditioning
              </p>
            </div>
            <div>
              <p className="font-editorial text-2xl sm:text-3xl text-[#173D32] tabular-nums">
                100%
              </p>
              <p className="text-[11px] tracking-[0.12em] uppercase text-[#173D32]/65 mt-1">
                Hand-Tied Silk
              </p>
            </div>
            <div>
              <p className="font-editorial text-2xl sm:text-3xl text-[#173D32] tabular-nums">
                7 Days
              </p>
              <p className="text-[11px] tracking-[0.12em] uppercase text-[#173D32]/65 mt-1">
                Daily Lahore Studio
              </p>
            </div>
          </div>

          <div className="mt-10">
            <button
              type="button"
              onClick={onDiscoverMore}
              className="inline-flex items-center gap-3 px-7 py-3.5 border border-[#173D32] text-[#173D32] text-xs font-medium tracking-[0.18em] uppercase hover:bg-[#173D32] hover:text-[#F8F6F0] transition-colors duration-200 cursor-pointer"
            >
              <span>Discover More</span>
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.5} />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
