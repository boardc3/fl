import { motion } from 'framer-motion';
import { lineGrow } from '@/lib/motion';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';

type AccentLineProps = {
  className?: string;
  align?: 'left' | 'center';
  animate?: boolean;
};

export function AccentLine({
  className = '',
  align = 'center',
  animate = true,
}: AccentLineProps) {
  const reduced = usePrefersReducedMotion();
  const origin = align === 'center' ? 'center' : 'left';

  if (!animate || reduced) {
    return (
      <span
        className={`block h-px w-16 bg-foxlane-orange ${align === 'center' ? 'mx-auto' : ''} ${className}`}
        aria-hidden="true"
      />
    );
  }

  return (
    <motion.span
      className={`block h-px w-16 bg-foxlane-orange ${align === 'center' ? 'mx-auto' : ''} ${className}`}
      style={{ originX: origin === 'center' ? 0.5 : 0 }}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-10%' }}
      variants={lineGrow}
      aria-hidden="true"
    />
  );
}
