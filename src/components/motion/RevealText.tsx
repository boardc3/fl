import { motion } from 'framer-motion';
import { usePrefersReducedMotion } from '@/hooks/usePrefersReducedMotion';
import { EASE_LUXURY, staggerContainer } from '@/lib/motion';

type SplitLinesProps = {
  text: string;
  className?: string;
  as?: 'h1' | 'h2' | 'p';
  delay?: number;
  id?: string;
};

export function SplitLines({ text, className = '', as = 'h1', delay = 0, id }: SplitLinesProps) {
  const reduced = usePrefersReducedMotion();
  const Tag = as;

  // Split on sentence boundaries for hero headlines
  const lines = text.includes('. ')
    ? text.split(/(?<=\.)\s+/)
    : [text];

  if (reduced) {
    return (
      <Tag className={className} id={id}>
        {text}
      </Tag>
    );
  }

  return (
    <Tag className={className} id={id} aria-label={text}>
      <motion.span
        className="block"
        initial="hidden"
        animate="visible"
        variants={staggerContainer(0.14, delay)}
        aria-hidden="true"
      >
        {lines.map((line) => (
          <motion.span
            key={line}
            className="block overflow-hidden"
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.06 } },
            }}
          >
            <motion.span
              className="block"
              variants={{
                hidden: { y: '110%', opacity: 0 },
                visible: {
                  y: 0,
                  opacity: 1,
                  transition: { duration: 0.9, ease: EASE_LUXURY },
                },
              }}
            >
              {line}
            </motion.span>
          </motion.span>
        ))}
      </motion.span>
    </Tag>
  );
}

type RevealTextProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
};

export function RevealText({ children, className = '', delay = 0 }: RevealTextProps) {
  const reduced = usePrefersReducedMotion();

  if (reduced) {
    return <span className={className}>{children}</span>;
  }

  return (
    <motion.span
      className={`block overflow-hidden ${className}`}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay, ease: EASE_LUXURY }}
    >
      {children}
    </motion.span>
  );
}
