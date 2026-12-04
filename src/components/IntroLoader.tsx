import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { BUSINESS_INFO } from '../data/businessData';

export function IntroLoader() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setVisible(false);
      return;
    }
    const timer = window.setTimeout(() => {
      setVisible(false);
    }, 850);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="intro-loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#052419] px-6 text-center"
          aria-live="polite"
          aria-label="ওয়েবসাইট লোড হচ্ছে"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col items-center"
          >
            <div className="relative mb-6 flex h-16 w-16 items-center justify-center rounded-2xl border border-[#C99B3B]/45 bg-[#093827]">
              <svg
                viewBox="0 0 48 48"
                className="h-9 w-9 text-[#E5C16C]"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                aria-hidden="true"
              >
                <path
                  d="M24 6L38 14V34L24 42L10 34V14L24 6Z"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <path
                  d="M17 26C17 21.5 20.2 18 24.5 18C28 18 31 20.5 31 24C31 27.8 27.8 30.5 23.5 30.5H19"
                  strokeLinecap="round"
                />
              </svg>
            </div>
            <p className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-white">
              {BUSINESS_INFO.brandName}
            </p>
            <p className="mt-2 text-sm text-[#E5C16C]">
              {BUSINESS_INFO.footerMotto}
            </p>
            <div className="mt-6 h-[2px] w-40 overflow-hidden rounded-full bg-white/15">
              <motion.div
                initial={{ x: '-100%' }}
                animate={{ x: '0%' }}
                transition={{ duration: 0.75, ease: [0.16, 1, 0.3, 1] }}
                className="h-full w-full bg-gradient-to-r from-[#9F7520] via-[#E5C16C] to-[#C99B3B]"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
