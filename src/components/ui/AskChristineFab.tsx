import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useState } from 'react';
import { EASE_LUXURY } from '@/lib/motion';

export function AskChristineFab() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 400);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed bottom-6 right-5 z-40 md:bottom-8 md:right-8"
          initial={{ opacity: 0, y: 24, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.95 }}
          transition={{ duration: 0.5, ease: EASE_LUXURY }}
        >
          <Link
            to="/schedule-a-visit"
            className="group flex items-center gap-3.5 rounded-full bg-foxlane-orange py-3.5 pl-4 pr-6 shadow-glow transition-all duration-500 ease-luxury hover:scale-[1.03] hover:shadow-glow-lg md:py-4 md:pl-5 md:pr-7"
            aria-label="Schedule a visit with Foxlane Homes"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/15 font-sans text-xs font-bold text-white transition-transform duration-500 group-hover:scale-110">
              ✦
            </span>
            <span className="hidden font-sans text-[10px] leading-tight text-white sm:block">
              <span className="block font-bold uppercase tracking-[0.2em]">
                Start Your Story
              </span>
              <span className="mt-0.5 block text-white/85 normal-case tracking-normal">
                Schedule a Visit
              </span>
            </span>
          </Link>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
