import { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

export function FeaturePhoto({ src, alt }: { src: string; alt: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [loaded, setLoaded] = useState(false);
  const reduced = usePrefersReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });
  const y = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);

  return (
    <section
      ref={ref}
      className="relative h-[clamp(360px,52vw,640px)] w-full overflow-hidden bg-foxlane-charcoal"
    >
      <motion.img
        src={src}
        alt={alt}
        onLoad={() => setLoaded(true)}
        style={reduced ? undefined : { y, scale: 1.12 }}
        className={`absolute inset-0 h-full w-full object-cover transition-[opacity,filter] duration-[1100ms] ease-luxury ${
          loaded ? 'opacity-100 blur-0' : 'opacity-0 blur-[14px]'
        }`}
      />
    </section>
  );
}
