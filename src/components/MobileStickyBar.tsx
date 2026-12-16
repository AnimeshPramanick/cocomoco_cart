import React, { useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from 'framer-motion';
import { MapPin, MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../config/siteConfig';

export const MobileStickyBar: React.FC = () => {
  const { scrollY } = useScroll();
  const shouldReduceMotion = useReducedMotion();
  const [visible, setVisible] = useState(false);

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setVisible(latest > 420);
  });

  const whatsappUrl = buildWhatsAppUrl(
    "Hi Cocomoco Cart! ♡ Where around Maidan are you today?"
  );

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 24 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-x-0 bottom-3 z-40 px-4 md:hidden"
        >
          <div className="mx-auto flex max-w-sm items-center gap-2 rounded-full border-2 border-[#795D4B] bg-[#FFF5E8]/95 p-1.5 shadow-[0_12px_28px_-8px_rgba(73,53,45,0.28)] backdrop-blur-md">
            <a
              href="#menu"
              className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1.5 rounded-full border border-[#795D4B] bg-[#C9955C] px-3 py-2 font-display text-xs font-bold text-[#49352D] transition-colors active:bg-[#AD7946]"
            >
              <span>Menu ♡</span>
            </a>
            <a
              href="#find-us"
              className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1 rounded-full border border-[#795D4B] bg-[#FFFAF2] px-3 py-2 font-display text-xs font-bold text-[#49352D] transition-colors active:bg-[#F4E8D5]"
            >
              <MapPin className="h-3.5 w-3.5 text-[#49352D]" aria-hidden="true" />
              <span>Maidan</span>
            </a>
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-1 rounded-full border border-[#795D4B] bg-[#F4E8D5] px-3 py-2 font-display text-xs font-bold text-[#49352D] transition-colors active:bg-[#E8C98D]"
            >
              <MessageCircle className="h-3.5 w-3.5 text-[#49352D]" aria-hidden="true" />
              <span>Today&apos;s Spot</span>
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
