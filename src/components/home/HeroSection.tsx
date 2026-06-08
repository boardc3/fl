import { motion } from 'framer-motion';
import { asset } from '@/data/site';
import { EASE_LUXURY } from '@/lib/motion';

const HEADLINE: { text: string; italic?: boolean }[] = [
  { text: 'We' },
  { text: 'build' },
  { text: 'more', italic: true },
  { text: 'than' },
  { text: 'just' },
  { text: 'homes,' },
  { text: 'we' },
  { text: 'build' },
  { text: 'your' },
  { text: 'story.', italic: true },
];

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07, delayChildren: 0.35 } },
};

const word = {
  hidden: { y: 22, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.85, ease: EASE_LUXURY } },
};

export function HeroSection() {
  return (
    <section className="relative w-full overflow-hidden bg-foxlane-charcoal">
      <div className="relative h-[clamp(560px,82vh,860px)] w-full">
        <img
          src={asset.hero}
          alt="Aerial view of a Foxlane custom home and neighborhood"
          className="absolute inset-0 h-full w-full object-cover motion-safe:animate-ken-burns"
        />
        {/* Cinematic vignette + top/bottom grading for legibility */}
        <div
          className="absolute inset-0 bg-gradient-to-b from-black/25 via-black/10 to-black/35"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 [box-shadow:inset_0_0_180px_60px_rgba(0,0,0,0.35)]"
          aria-hidden="true"
        />

        {/* Inset frame — eases in */}
        <motion.div
          className="pointer-events-none absolute inset-5 border border-foxlane-cream/50 md:inset-8 lg:inset-10"
          aria-hidden="true"
          initial={{ opacity: 0, scale: 1.02 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1.4, ease: EASE_LUXURY, delay: 0.15 }}
        />

        {/* Centered messaging */}
        <div className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center text-foxlane-cream">
          <motion.h1
            className="display-h max-w-[16ch] text-[30px] leading-[1.14] text-foxlane-cream sm:text-[48px] md:text-[64px] lg:text-[78px]"
            variants={container}
            initial="hidden"
            animate="visible"
          >
            {HEADLINE.map((w, i) => (
              <motion.span
                key={i}
                className={`inline-block ${w.italic ? 'italic' : ''}`}
                variants={word}
              >
                {w.text}
                {i < HEADLINE.length - 1 ? '\u00A0' : ''}
              </motion.span>
            ))}
          </motion.h1>

          <motion.a
            href="#locations"
            className="group mt-10 font-sans text-[14px] font-semibold uppercase tracking-[0.24em] text-foxlane-cream transition-colors duration-300 hover:text-foxlane-orange"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.25 }}
          >
            Choose a Location
            <span className="mx-auto mt-2 block h-px w-0 bg-foxlane-orange transition-all duration-500 ease-luxury group-hover:w-full" />
          </motion.a>

          <motion.div
            className="absolute bottom-10 left-1/2 -translate-x-1/2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 1.5 }}
            aria-hidden="true"
          >
            <motion.svg
              width="20"
              height="34"
              viewBox="0 0 20 34"
              fill="none"
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 2.2, ease: 'easeInOut', repeat: Infinity }}
            >
              <path
                d="M10 0v26M10 26l-7-7M10 26l7-7"
                stroke="currentColor"
                strokeWidth="1.3"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="text-foxlane-cream/90"
              />
            </motion.svg>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
