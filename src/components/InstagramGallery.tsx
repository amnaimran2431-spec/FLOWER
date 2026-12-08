import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, Instagram, X } from 'lucide-react';
import { GALLERY_POSTS } from '../data/flowers';
import { GalleryPost } from '../types/floral';
import { BRAND_INFO, buildWhatsAppUrl } from '../utils/whatsapp';
import { FloralImage } from './FloralImage';

export function InstagramGallery() {
  const [activePost, setActivePost] = useState<GalleryPost | null>(null);

  return (
    <section
      id="gallery"
      className="bg-white py-20 sm:py-24 lg:py-28 border-b border-[#173D32]/10"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12 lg:mb-14">
          <div>
            <p className="text-[11px] tracking-[0.24em] uppercase text-[#B69A65] font-medium mb-3">
              From the Studio Journal
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl leading-[1.08] font-normal text-[#173D32]">
              Seasonal Botanical Moments
            </h2>
          </div>

          <a
            href={buildWhatsAppUrl(
              `Hello ${BRAND_INFO.name}, I saw your seasonal gallery and would love to inquire about a custom bouquet.`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-xs tracking-[0.16em] uppercase text-[#173D32] border-b border-[#173D32]/35 pb-1 hover:border-[#B69A65] hover:text-[#B69A65] transition-colors whitespace-nowrap self-start sm:self-auto"
          >
            <Instagram className="h-4 w-4" strokeWidth={1.5} />
            <span>{BRAND_INFO.instagramHandle}</span>
            <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={1.5} />
          </a>
        </div>

        {/* 6-Tile Editorial Social Gallery */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-5">
          {GALLERY_POSTS.map((post, idx) => (
            <motion.button
              key={post.id}
              type="button"
              onClick={() => setActivePost(post)}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.5,
                delay: idx * 0.05,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="group relative aspect-[3/4] w-full overflow-hidden bg-[#F8F6F0] border border-[#173D32]/10 text-left cursor-pointer"
            >
              <FloralImage
                src={post.image}
                alt={post.caption}
                className={`w-full h-full object-cover ${
                  post.imagePosition || 'object-center'
                } transition-transform duration-700 group-hover:scale-105`}
              />
              <div className="absolute inset-0 bg-[#173D32]/0 group-hover:bg-[#173D32]/55 transition-colors duration-300 flex flex-col justify-end p-4 opacity-0 group-hover:opacity-100">
                <p className="text-[10px] tracking-[0.18em] uppercase text-[#E9D5D0] mb-1">
                  {post.collectionTag}
                </p>
                <p className="text-xs text-[#F8F6F0] leading-snug line-clamp-3">
                  {post.caption}
                </p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Gallery Lightbox Modal */}
      <AnimatePresence>
        {activePost && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-[#0F2B23]/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
            onClick={() => setActivePost(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 10 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#F8F6F0] max-w-3xl w-full grid grid-cols-1 md:grid-cols-12 overflow-hidden border border-[#173D32]/15"
            >
              <div className="md:col-span-7 aspect-[4/5] bg-white">
                <FloralImage
                  src={activePost.image}
                  alt={activePost.caption}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="md:col-span-5 p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="text-[11px] tracking-[0.2em] uppercase text-[#B69A65]">
                      {activePost.collectionTag}
                    </span>
                    <button
                      type="button"
                      onClick={() => setActivePost(null)}
                      aria-label="Close gallery lightbox"
                      className="p-1.5 text-[#173D32]/70 hover:text-[#173D32] cursor-pointer"
                    >
                      <X className="h-5 w-5" />
                    </button>
                  </div>
                  <h3 className="font-editorial text-2xl text-[#173D32] mb-3">
                    {BRAND_INFO.instagramHandle}
                  </h3>
                  <p className="text-sm text-[#173D32]/80 leading-relaxed">
                    {activePost.caption}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-[#173D32]/12">
                  <a
                    href={buildWhatsAppUrl(
                      `Hello ${BRAND_INFO.name}, I would like to commission an arrangement inspired by "${activePost.collectionTag}".`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 bg-[#173D32] text-[#F8F6F0] text-xs tracking-[0.16em] uppercase hover:bg-[#0F2B23] transition-colors"
                  >
                    <span>Request This Aesthetic</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
