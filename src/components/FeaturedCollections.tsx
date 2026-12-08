import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import { FEATURED_COLLECTIONS } from '../data/flowers';
import { CollectionCategory } from '../types/floral';
import { FloralImage } from './FloralImage';

interface FeaturedCollectionsProps {
  onSelectCategory: (category: Exclude<CollectionCategory, 'All'>) => void;
}

export function FeaturedCollections({ onSelectCategory }: FeaturedCollectionsProps) {
  return (
    <section
      id="collections"
      className="bg-white py-20 sm:py-24 lg:py-28 border-b border-[#173D32]/10"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 lg:mb-16">
          <div>
            <p className="text-[11px] tracking-[0.24em] uppercase text-[#B69A65] font-medium mb-3">
              Curated Collections
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl lg:text-[3.5rem] leading-[1.08] font-normal text-[#173D32]">
              Flowers for Every Feeling
            </h2>
          </div>
          <p className="text-sm sm:text-base text-[#173D32]/75 max-w-md leading-relaxed">
            Four distinct botanical expressions, each composed with seasonal stems and
            finished by hand in our Lahore atelier.
          </p>
        </div>

        {/* 4 Large Image-Led Editorial Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {FEATURED_COLLECTIONS.map((col, idx) => (
            <motion.article
              key={col.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.55,
                delay: idx * 0.08,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group cursor-pointer flex flex-col"
              onClick={() => onSelectCategory(col.title)}
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#F8F6F0] border border-[#173D32]/8">
                <FloralImage
                  src={col.image}
                  alt={col.title}
                  className={`w-full h-full object-cover ${
                    col.imagePosition || 'object-center'
                  } transition-transform duration-700 ease-out group-hover:scale-105`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#173D32]/65 via-transparent to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300" />

                <div className="absolute inset-x-0 bottom-0 p-6 text-[#F8F6F0]">
                  <p className="text-[10px] tracking-[0.22em] uppercase text-[#E9D5D0] mb-1.5">
                    {col.kicker}
                  </p>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-editorial text-2xl sm:text-[1.7rem] leading-tight font-normal">
                      {col.title}
                    </h3>
                    <ArrowUpRight
                      className="h-4 w-4 text-[#B69A65] shrink-0 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      strokeWidth={1.5}
                    />
                  </div>
                </div>
              </div>

              <p className="mt-4 text-sm text-[#173D32]/75 leading-relaxed">
                {col.description}
              </p>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
