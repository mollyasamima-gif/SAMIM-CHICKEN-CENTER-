import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { GALLERY_PHOTOS } from '../data/businessData';
import { SmartImage } from './SmartImage';

export function GallerySection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  useEffect(() => {
    if (activeIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveIndex(null);
      } else if (e.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % GALLERY_PHOTOS.length
        );
      } else if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + GALLERY_PHOTOS.length) % GALLERY_PHOTOS.length
        );
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex]);

  const currentPhoto = activeIndex !== null ? GALLERY_PHOTOS[activeIndex] : null;

  return (
    <section id="gallery" className="bg-[#F4F7F4] py-20 sm:py-28 border-b border-[#052419]/8">
      <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-10">
          <div className="max-w-xl">
            <p className="text-sm font-semibold text-[#9F7520]">ছবি গ্যালারি</p>
            <h2 className="mt-2 font-display text-[clamp(1.85rem,3.4vw,2.85rem)] font-bold leading-tight text-[#052419]">
              আমাদের পোল্ট্রি ও সরবরাহ ব্যবস্থার ঝলক
            </h2>
          </div>
          <p className="max-w-md text-[15px] leading-relaxed text-[#3B544A]">
            যেকোনো ছবিতে ক্লিক করে বড় আকারে দেখুন। পরিচ্ছন্নতা, সুস্থতা ও মানসম্মত সরবরাহই আমাদের পরিচয়ের মূল ভিত্তি।
          </p>
        </div>

        {/* Asymmetric Editorial Photo Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 auto-rows-[230px] gap-4 sm:gap-5">
          {GALLERY_PHOTOS.map((photo, index) => (
            <motion.button
              key={photo.id}
              type="button"
              onClick={() => setActiveIndex(index)}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                duration: 0.4,
                delay: (index % 4) * 0.05,
                ease: [0.16, 1, 0.3, 1],
              }}
              aria-label={`${photo.title} — বড় করে দেখুন`}
              className={`group relative overflow-hidden rounded-2xl border border-[#052419]/10 bg-[#052419] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#C99B3B] ${
                photo.span || ''
              }`}
            >
              <SmartImage
                src={photo.image}
                alt={photo.title}
                fallbackTitle={photo.title}
                className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-106"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#052419]/88 via-[#052419]/20 to-transparent opacity-85 transition-opacity duration-200 group-hover:opacity-95"
              />
              <div className="absolute top-3.5 right-3.5 flex h-9 w-9 items-center justify-center rounded-lg bg-[#052419]/70 text-[#E5C16C] backdrop-blur-sm opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                <Expand className="h-4 w-4" aria-hidden="true" />
              </div>
              <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                <p className="font-display text-base sm:text-lg font-bold text-white leading-snug">
                  {photo.title}
                </p>
                <p className="mt-1 text-xs sm:text-sm text-white/80 line-clamp-2">
                  {photo.caption}
                </p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox Viewer */}
      <AnimatePresence>
        {currentPhoto && activeIndex !== null && (
          <motion.div
            key="gallery-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-label={currentPhoto.title}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#041811]/95 backdrop-blur-md p-4 sm:p-8"
            onClick={() => setActiveIndex(null)}
          >
            <div
              className="relative w-full max-w-4xl"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Top Controls */}
              <div className="mb-3 flex items-center justify-between text-white">
                <p className="text-sm text-[#E5C16C] tabular-nums">
                  ছবি {activeIndex + 1} / {GALLERY_PHOTOS.length}
                </p>
                <button
                  type="button"
                  onClick={() => setActiveIndex(null)}
                  aria-label="ছবি বন্ধ করুন"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/20 bg-white/10 text-white hover:bg-white/20 transition-colors"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Main Image Frame */}
              <div className="relative overflow-hidden rounded-2xl border border-[#E5C16C]/30 bg-[#052419]">
                <SmartImage
                  src={currentPhoto.image}
                  alt={currentPhoto.title}
                  fallbackTitle={currentPhoto.title}
                  loading="eager"
                  className="max-h-[70vh] w-full object-contain bg-[#052419]"
                />
              </div>

              {/* Caption & Prev/Next Controls */}
              <div className="mt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <h3 className="font-display text-xl font-bold text-white">
                    {currentPhoto.title}
                  </h3>
                  <p className="mt-1 text-sm text-white/75">
                    {currentPhoto.caption}
                  </p>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex(
                        (activeIndex - 1 + GALLERY_PHOTOS.length) %
                          GALLERY_PHOTOS.length
                      )
                    }
                    aria-label="আগের ছবি"
                    className="inline-flex h-11 items-center gap-1.5 rounded-lg border border-white/20 bg-white/10 px-4 text-sm font-medium text-white hover:bg-white/20 transition-colors"
                  >
                    <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                    <span>আগেরটি</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setActiveIndex((activeIndex + 1) % GALLERY_PHOTOS.length)
                    }
                    aria-label="পরের ছবি"
                    className="inline-flex h-11 items-center gap-1.5 rounded-lg bg-[#C99B3B] px-4 text-sm font-semibold text-[#052419] hover:bg-[#E5C16C] transition-colors"
                  >
                    <span>পরেরটি</span>
                    <ChevronRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
