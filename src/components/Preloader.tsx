import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { CuteHeart, CuteSparkle } from './Doodles';
import { SITE_CONFIG } from '../config/siteConfig';

interface PreloaderProps {
  onComplete: () => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ onComplete }) => {
  const shouldReduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(true);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (shouldReduceMotion) {
      setProgress(100);
      const t = window.setTimeout(() => {
        setVisible(false);
        onComplete();
      }, 280);
      return () => window.clearTimeout(t);
    }

    const start = performance.now();
    const duration = 1150;
    let rafId = 0;

    const tick = (now: number) => {
      const elapsed = Math.max(0, now - start);
      const pct = Math.max(0, Math.min(100, Math.round((elapsed / duration) * 100)));
      setProgress(pct);
      if (elapsed < duration) {
        rafId = requestAnimationFrame(tick);
      } else {
        window.setTimeout(() => {
          setVisible(false);
          onComplete();
        }, 180);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [onComplete, shouldReduceMotion]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          aria-live="polite"
          aria-label="Loading Cocomoco Cart"
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            y: shouldReduceMotion ? 0 : -24,
            transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center overflow-hidden bg-[#FFF5E8] px-6 text-center coco-grain"
        >
          {/* Floating warm caramel, honey & sage sprinkles */}
          {!shouldReduceMotion && (
            <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
              <motion.div
                animate={{ y: [-8, 10, -8], rotate: [-8, 8, -8] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute left-[14%] top-[22%]"
              >
                <CuteHeart className="w-8 h-8" fill="#C9955C" />
              </motion.div>
              <motion.div
                animate={{ y: [8, -10, 8], rotate: [8, -8, 8] }}
                transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute right-[16%] top-[20%]"
              >
                <CuteSparkle className="w-8 h-8" fill="#E8C98D" />
              </motion.div>
              <motion.div
                animate={{ y: [-6, 8, -6], scale: [1, 1.12, 1] }}
                transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute left-[22%] bottom-[22%]"
              >
                <CuteSparkle className="w-7 h-7" fill="#A9B59A" />
              </motion.div>
              <motion.div
                animate={{ y: [6, -9, 6], rotate: [0, 12, 0] }}
                transition={{ duration: 3.1, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute right-[20%] bottom-[24%]"
              >
                <CuteHeart className="w-7 h-7" fill="#E8C98D" />
              </motion.div>
              {/* Warm sprinkle pills */}
              <span className="absolute left-[34%] top-[16%] h-2.5 w-6 rotate-45 rounded-full bg-[#C9955C]/70" />
              <span className="absolute right-[32%] bottom-[16%] h-2.5 w-6 -rotate-30 rounded-full bg-[#A9B59A]/80" />
              <span className="absolute left-[12%] top-[55%] h-2.5 w-5 rotate-12 rounded-full bg-[#E8C98D]" />
            </div>
          )}

          {/* Center crest logo */}
          <motion.div
            initial={shouldReduceMotion ? false : { scale: 0.84, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20 }}
            className="relative flex flex-col items-center"
          >
            <motion.div
              animate={shouldReduceMotion ? undefined : { y: [0, -8, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
              className="mb-4 h-28 w-28 overflow-hidden rounded-full border-[3px] border-[#795D4B] bg-[#F4E8D5] p-1 sticker-shadow"
            >
              <img
                src={SITE_CONFIG.mascots.logo}
                alt="Cocomoco Cart mascot crest logo"
                width={112}
                height={112}
                className="h-full w-full rounded-full object-cover"
              />
            </motion.div>

            <h2 className="font-display text-2xl font-bold tracking-wide text-[#49352D] sm:text-3xl">
              {SITE_CONFIG.brandName}
            </h2>
            <p className="mt-1.5 font-hand text-xl font-bold text-[#795D4B]">
              Whipping up something sweet...
            </p>

            {/* Progress Bar */}
            <div className="mt-5 h-3.5 w-56 overflow-hidden rounded-full border-2 border-[#795D4B] bg-[#FFFAF2] p-0.5">
              <div
                className="h-full rounded-full bg-gradient-to-r from-[#C9955C] via-[#E8C98D] to-[#A9B59A] transition-[width] duration-75"
                style={{ width: `${progress}%` }}
              />
            </div>
            <span className="mt-2 font-display text-xs font-semibold tracking-widest text-[#795D4B]">
              {progress}%
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
