import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { KenBurnsHero } from '@/components/motion/ParallaxImage';
import { RevealText } from '@/components/motion/RevealText';
import { AccentLine } from '@/components/ui/AccentLine';
import { EASE_LUXURY } from '@/lib/motion';

type PageHeroProps = {
  title: string;
  description?: string;
  image?: string;
  imageAlt?: string;
  children?: ReactNode;
  compact?: boolean;
};

export function PageHero({
  title,
  description,
  image,
  imageAlt = '',
  children,
  compact = false,
}: PageHeroProps) {
  const minHeight = compact
    ? 'min-h-[340px] md:min-h-[420px]'
    : 'min-h-[460px] md:min-h-[560px]';

  return (
    <section className={`relative flex items-end overflow-hidden ${minHeight}`}>
      {image ? (
        <KenBurnsHero
          src={image}
          alt={imageAlt}
          overlay={
            <>
              <div className="absolute inset-0 bg-gradient-to-t from-black/78 via-black/42 to-black/20" />
              <div className="grain-overlay absolute inset-0 opacity-25 mix-blend-overlay" />
            </>
          }
        />
      ) : (
        <div className="absolute inset-0 bg-foxlane-slate">
          <div className="grain-overlay absolute inset-0 opacity-20" />
        </div>
      )}

      <div className="relative container-luxury w-full pb-16 pt-36 lg:pb-24 lg:pt-44">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, ease: EASE_LUXURY }}
          >
            <AccentLine align="left" className="mb-6 bg-white/90" animate={false} />
            <h1 className="text-balance text-[2.25rem] leading-[1.1] text-white md:text-5xl lg:text-6xl">
              {title}
            </h1>
          </motion.div>
          {description && (
            <RevealText
              delay={0.15}
              className="mt-6 text-lg leading-[1.75] text-white/88 md:text-xl"
            >
              {description}
            </RevealText>
          )}
          {children && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.8, ease: EASE_LUXURY }}
            >
              {children}
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
