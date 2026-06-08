import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { brands } from '@/data/site';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Stagger, StaggerItem } from '@/components/motion/AnimateIn';

export function BrandsSection() {
  return (
    <section
      className="relative section-padding bg-foxlane-cream"
      aria-labelledby="brands-heading"
    >
      <div className="container-luxury">
        <SectionHeading
          eyebrow="Our Portfolio"
          title="Explore Our Brands"
          description="No matter if you're looking for a single-family neighborhood or a 55+ community, every Foxlane community is the perfect setting for your story."
          className="mb-16 md:mb-24"
        />

        <Stagger className="grid gap-6 md:grid-cols-3 md:gap-7" stagger={0.15}>
          {brands.map((brand) => (
            <StaggerItem key={brand.id}>
              <Link
                to={brand.href}
                className="group relative block min-h-[440px] overflow-hidden rounded-sm md:min-h-[560px]"
              >
                <motion.img
                  src={brand.image}
                  alt=""
                  className="absolute inset-0 h-full w-full object-cover"
                  loading="lazy"
                  width={800}
                  height={1000}
                  whileHover={{ scale: 1.06 }}
                  transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-black/5 transition-opacity duration-700 group-hover:from-black/90" />
                <div className="absolute inset-3 border border-white/0 transition-all duration-700 group-hover:inset-4 group-hover:border-white/25" />

                <div className="relative flex h-full min-h-[440px] flex-col items-center justify-end p-9 text-center md:min-h-[560px] md:p-11">
                  <motion.img
                    src={brand.logo}
                    alt={brand.logoAlt}
                    className="mb-7 max-h-16 w-auto max-w-[200px] object-contain md:max-h-[4.5rem] md:max-w-[240px]"
                    loading="lazy"
                    whileHover={{ scale: 1.04 }}
                    transition={{ duration: 0.5 }}
                  />
                  <p className="max-w-xs text-base leading-relaxed text-white/88 md:text-lg">
                    {brand.tagline}
                  </p>
                  <span className="mt-8 inline-flex translate-y-2 items-center gap-2.5 font-sans text-[10px] font-semibold uppercase tracking-[0.28em] text-foxlane-orange opacity-0 transition-all duration-500 ease-luxury group-hover:translate-y-0 group-hover:opacity-100">
                    Explore Brand
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                      <path
                        d="M2 7H12M12 7L7.5 2.5M12 7L7.5 11.5"
                        stroke="currentColor"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                </div>
              </Link>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}
