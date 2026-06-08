import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Seo } from '@/components/Seo';
import { PageHero } from '@/components/ui/PageHero';
import { images } from '@/data/site';
import { Stagger, StaggerItem } from '@/components/motion/AnimateIn';
import { EASE_LUXURY } from '@/lib/motion';

export function GalleryPage() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <>
      <Seo
        title="Photo Gallery"
        description="Browse stunning photography showcasing the craftsmanship, design, and attention to detail in every Foxlane home."
        path="/gallery"
        image={images.gallery[0]}
      />
      <PageHero
        title="Photo Gallery"
        description="See the craftsmanship and attention to detail that goes into every Foxlane home."
        image={images.gallery[0]}
        imageAlt="Foxlane home interior gallery"
        compact
      />

      <section className="section-padding">
        <div className="container-luxury">
          <Stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" stagger={0.08}>
            {images.gallery.map((src, index) => (
              <StaggerItem key={src}>
                <motion.button
                  type="button"
                  className="group relative aspect-[4/3] w-full overflow-hidden rounded-sm"
                  onClick={() => setActiveIndex(index)}
                  aria-label={`View gallery image ${index + 1}`}
                  whileHover={{ scale: 1.01 }}
                  transition={{ duration: 0.5, ease: EASE_LUXURY }}
                >
                  <img
                    src={src}
                    alt={`Foxlane home photography ${index + 1}`}
                    className="h-full w-full object-cover transition-transform duration-700 ease-luxury group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-black/0 transition-colors duration-500 group-hover:bg-black/25" />
                  <div className="absolute inset-3 border border-white/0 transition-all duration-500 group-hover:border-white/30" />
                </motion.button>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      <AnimatePresence>
        {activeIndex !== null && (
          <motion.div
            className="fixed inset-0 z-[60] flex items-center justify-center bg-black/92 p-6 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-label="Image lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35, ease: EASE_LUXURY }}
            onClick={() => setActiveIndex(null)}
          >
            <motion.button
              type="button"
              className="absolute right-6 top-6 font-sans text-[11px] uppercase tracking-[0.25em] text-white/70 transition-colors hover:text-white"
              onClick={() => setActiveIndex(null)}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.15 }}
            >
              Close
            </motion.button>
            <motion.img
              src={images.gallery[activeIndex]}
              alt={`Foxlane home photography ${activeIndex + 1}`}
              className="max-h-[88vh] max-w-full object-contain shadow-luxury-lg"
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.45, ease: EASE_LUXURY }}
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
