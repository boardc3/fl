import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

type ParallaxImageProps = {
  src: string;
  alt: string;
  className?: string;
  overlay?: React.ReactNode;
  speed?: number;
  priority?: boolean;
  width?: number;
  height?: number;
};

export function ParallaxImage({
  src,
  alt,
  className = '',
  overlay,
  speed = 0.15,
  priority = false,
  width,
  height,
}: ParallaxImageProps) {
  const ref = useRef<HTMLDivElement>(null);
  const reduced = usePrefersReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  });

  const y = useTransform(scrollYProgress, [0, 1], [`-${speed * 100}%`, `${speed * 100}%`]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [1.08, 1, 1.08]);

  return (
    <div ref={ref} className={`absolute inset-0 overflow-hidden ${className}`}>
      <motion.div
        className="absolute inset-0 h-[120%] w-full -top-[10%]"
        style={reduced ? undefined : { y, scale }}
      >
        <img
          src={src}
          alt={alt}
          className="h-full w-full object-cover"
          loading={priority ? 'eager' : 'lazy'}
          fetchPriority={priority ? 'high' : 'auto'}
          width={width}
          height={height}
        />
      </motion.div>
      {overlay}
    </div>
  );
}

type KenBurnsProps = {
  src: string;
  alt: string;
  overlay?: React.ReactNode;
  width?: number;
  height?: number;
};

export function KenBurnsHero({
  src,
  alt,
  overlay,
  width,
  height,
}: KenBurnsProps) {
  const reduced = usePrefersReducedMotion();

  return (
    <div className="absolute inset-0 overflow-hidden">
      <motion.img
        src={src}
        alt={alt}
        className="h-full w-full object-cover object-center"
        fetchPriority="high"
        width={width}
        height={height}
        initial={{ scale: 1 }}
        animate={reduced ? { scale: 1 } : { scale: 1.08 }}
        transition={
          reduced
            ? { duration: 0 }
            : { duration: 22, ease: 'linear', repeat: Infinity, repeatType: 'reverse' }
        }
      />
      {overlay}
    </div>
  );
}
