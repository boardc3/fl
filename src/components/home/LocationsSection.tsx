import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { AnimateIn } from '@/components/motion/AnimateIn';
import { tailoredLocations } from '@/data/site';
import { EASE_LUXURY } from '@/lib/motion';

function Arrow({ dir }: { dir: 'left' | 'right' }) {
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <path
        d={dir === 'left' ? 'M11 3 5 9l6 6' : 'M7 3l6 6-6 6'}
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function LocationsSection() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const total = tailoredLocations.length;
  const go = (dir: number) => setIndex((i) => (i + dir + total) % total);
  const current = tailoredLocations[index];

  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setIndex((i) => (i + 1) % total), 5000);
    return () => clearInterval(t);
  }, [paused, total, index]);

  return (
    <section id="locations" className="bg-foxlane-cream py-20 md:py-24">
      <div className="mx-auto grid max-w-[1200px] items-center gap-12 px-6 md:px-10 lg:grid-cols-2 lg:gap-16">
        <AnimateIn variant="fadeUp" className="order-2 lg:order-1">
          <h2 className="display-h text-[34px] sm:text-[48px] lg:text-[56px]">
            Locations <em className="italic">Tailored</em> to Your Lifestyle
          </h2>
          <p className="mt-6 max-w-[440px] font-body text-[17px] leading-[1.65] text-foxlane-charcoal/85">
            Foxlane Homes believes the location of your dream home is just as important as the home
            itself. That&rsquo;s why we strategically choose our neighborhood locations with your
            lifestyle in mind. Lifestyle amenities, privacy, accessibility to major roadways, and
            school districts are all top priorities for our homeowners, which means they are a
            priority to us, as well.
          </p>
        </AnimateIn>

        <AnimateIn variant="fadeUp" delay={0.1} className="order-1 lg:order-2">
          <div
            className="relative aspect-[5/4] w-full overflow-hidden bg-foxlane-charcoal"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
          >
            <AnimatePresence mode="popLayout">
              <motion.img
                key={current.image}
                src={current.image}
                alt={current.name}
                className="absolute inset-0 h-full w-full object-cover grayscale"
                initial={{ opacity: 0, scale: 1.09 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{
                  opacity: { duration: 0.8, ease: EASE_LUXURY },
                  scale: { duration: 6, ease: 'linear' },
                }}
              />
            </AnimatePresence>
            <div
              className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent"
              aria-hidden="true"
            />
            <h3 className="absolute bottom-5 left-6 font-serif text-[40px] font-light text-foxlane-cream md:text-[56px]">
              {current.name}
            </h3>
            <div className="absolute bottom-5 right-6 flex gap-3 text-foxlane-cream">
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Previous location"
                className="flex h-12 w-12 items-center justify-center rounded-full border border-foxlane-cream/70 transition-colors duration-300 hover:bg-foxlane-cream hover:text-foxlane-charcoal"
              >
                <Arrow dir="left" />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Next location"
                className="flex h-12 w-12 items-center justify-center rounded-full border border-foxlane-cream/70 transition-colors duration-300 hover:bg-foxlane-cream hover:text-foxlane-charcoal"
              >
                <Arrow dir="right" />
              </button>
            </div>
          </div>
        </AnimateIn>
      </div>
    </section>
  );
}
