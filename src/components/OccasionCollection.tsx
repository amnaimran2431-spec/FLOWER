import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { OCCASION_ITEMS } from '../data/flowers';
import { OccasionType } from '../types/floral';
import { FloralImage } from './FloralImage';

interface OccasionCollectionProps {
  onSelectOccasion: (occasion: OccasionType) => void;
}

export function OccasionCollection({ onSelectOccasion }: OccasionCollectionProps) {
  return (
    <section className="bg-[#F8F6F0] py-20 sm:py-24 lg:py-28 border-b border-[#173D32]/10">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 lg:mb-16">
          <div>
            <p className="text-[11px] tracking-[0.24em] uppercase text-[#B69A65] font-medium mb-3">
              By Occasion
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl leading-[1.08] font-normal text-[#173D32]">
              Designed for Life&apos;s Milestones
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#173D32]/75 max-w-md leading-relaxed">
            Select an occasion to view curated bouquets tailored to its sentiment, palette,
            and botanical symbolism.
          </p>
        </div>

        {/* 5 Refined Editorial Occasion Image Blocks */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 lg:gap-6">
          {OCCASION_ITEMS.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => onSelectOccasion(item.id)}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.5,
                delay: idx * 0.06,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group text-left bg-white border border-[#173D32]/10 flex flex-col overflow-hidden cursor-pointer transition-transform duration-200 hover:-translate-y-0.5"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#F8F6F0]">
                <FloralImage
                  src={item.image}
                  alt={`${item.title} floral collection`}
                  className={`w-full h-full object-cover ${
                    item.imagePosition || 'object-center'
                  } transition-transform duration-700 group-hover:scale-105`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#173D32]/70 via-[#173D32]/10 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between text-[#F8F6F0]">
                  <h3 className="font-editorial text-3xl font-normal leading-none">
                    {item.title}
                  </h3>
                  <ArrowUpRight
                    className="h-4 w-4 text-[#B69A65] shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    strokeWidth={1.5}
                  />
                </div>
              </div>

              <div className="p-4 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-xs font-medium text-[#173D32] mb-1.5">
                    {item.tagline}
                  </p>
                  <p className="text-xs text-[#173D32]/70 leading-relaxed line-clamp-3">
                    {item.description}
                  </p>
                </div>
                <p className="mt-4 pt-3 border-t border-[#173D32]/10 text-[11px] text-[#B69A65] tracking-[0.06em] truncate">
                  {item.recommendedStems}
                </p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
