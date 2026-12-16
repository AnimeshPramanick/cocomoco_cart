import React from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import { MapPin, Sparkles } from 'lucide-react';
import {
  CuteCherry,
  CuteHeart,
  CuteSparkle,
  CuteStrawberry,
  WavyDivider,
} from './Doodles';
import { MagneticButton } from './MotionPrimitives';
import { SITE_CONFIG } from '../config/siteConfig';

export const Hero: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  // Desktop mouse parallax motion values
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 20 });

  const cupPrimaryX = useTransform(smoothX, [-1, 1], [-14, 14]);
  const cupPrimaryY = useTransform(smoothY, [-1, 1], [-10, 10]);
  const cupSecondaryX = useTransform(smoothX, [-1, 1], [18, -18]);
  const cupSecondaryY = useTransform(smoothY, [-1, 1], [14, -14]);
  const stickerX = useTransform(smoothX, [-1, 1], [-22, 22]);
  const stickerY = useTransform(smoothY, [-1, 1], [-16, 16]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (shouldReduceMotion) return;
    if (typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    mouseX.set(nx);
    mouseY.set(ny);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const scrollToSection = (selector: string) => {
    const el = document.querySelector(selector);
    if (el) {
      el.scrollIntoView({ behavior: shouldReduceMotion ? 'auto' : 'smooth' });
    }
  };

  const lineWords = SITE_CONFIG.heroHeadlineLines.map((line) => line.split(' '));

  return (
    <section
      id="home"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative overflow-hidden bg-[#FFF5E8] pt-24 pb-16 sm:pt-28 sm:pb-24 lg:pt-32 lg:pb-28 coco-grain"
    >
      {/* Cozy warm café organic backdrop blobs */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div className="absolute -left-24 top-12 h-72 w-72 rounded-full bg-[#E8C98D]/35 blur-3xl sm:h-96 sm:w-96" />
        <div className="absolute -right-20 top-24 h-72 w-72 rounded-full bg-[#F4E8D5]/80 blur-3xl sm:h-[26rem] sm:w-[26rem]" />
        <div className="absolute bottom-8 left-1/3 h-64 w-64 rounded-full bg-[#A9B59A]/25 blur-3xl" />
        {/* Organic decorative curved SVG lines */}
        <svg
          viewBox="0 0 1440 500"
          fill="none"
          className="absolute inset-x-0 top-10 w-full opacity-55"
        >
          <path
            d="M-60 190 C 220 40, 440 330, 740 160 C 980 20, 1210 280, 1500 110"
            stroke="#C9955C"
            strokeWidth="3"
            strokeDasharray="10 10"
            strokeLinecap="round"
          />
          <path
            d="M-40 380 C 260 470, 520 260, 860 390 C 1100 480, 1290 310, 1500 370"
            stroke="#A9B59A"
            strokeWidth="2.5"
            strokeDasharray="8 12"
            strokeLinecap="round"
          />
        </svg>
      </div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* LEFT / TOP COPY COLUMN */}
          <div className="relative z-10 text-center lg:col-span-6 lg:text-left">
            {/* Location pill badge */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="mb-5 inline-flex items-center gap-2 rounded-full border-2 border-[#795D4B] bg-[#F4E8D5] px-4 py-1.5 text-xs font-bold tracking-wide text-[#49352D] sticker-shadow-sm sm:text-sm"
            >
              <MapPin className="h-4 w-4 text-[#795D4B]" aria-hidden="true" />
              <span>Maidan, Kolkata • Indie Dessert Cart</span>
              <Sparkles className="h-3.5 w-3.5 text-[#795D4B]" aria-hidden="true" />
            </motion.div>

            {/* Word-by-word playful bounce H1 */}
            <h1 className="font-display text-[2.75rem] leading-[0.98] font-bold tracking-tight text-[#49352D] sm:text-6xl lg:text-[4.25rem]">
              {lineWords.map((words, lineIdx) => (
                <span key={lineIdx} className="block">
                  {words.map((word, wordIdx) => {
                    const globalIdx = lineIdx * 3 + wordIdx;
                    const isAccent = lineIdx === 1;
                    return (
                      <motion.span
                        key={`${lineIdx}-${wordIdx}`}
                        initial={shouldReduceMotion ? false : { opacity: 0, y: 28, rotate: -4, scale: 0.88 }}
                        animate={{ opacity: 1, y: 0, rotate: 0, scale: 1 }}
                        transition={{
                          type: 'spring',
                          stiffness: 320,
                          damping: 18,
                          delay: shouldReduceMotion ? 0 : 0.18 + globalIdx * 0.08,
                        }}
                        className={`mr-3 inline-block last:mr-0 ${
                          isAccent
                            ? 'relative text-[#795D4B] drop-shadow-[0_4px_0_#E8C98D]'
                            : ''
                        }`}
                      >
                        {word}
                      </motion.span>
                    );
                  })}
                </span>
              ))}
            </h1>

            {/* Editorial supporting line */}
            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: shouldReduceMotion ? 0 : 0.55 }}
              className="mt-4 font-editorial text-lg italic font-medium text-[#795D4B] sm:text-2xl"
            >
              “{SITE_CONFIG.heroAltLine}”
            </motion.p>

            {/* Description */}
            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: shouldReduceMotion ? 0 : 0.65 }}
              className="mx-auto mt-4 max-w-lg text-base leading-relaxed text-[#49352D]/90 sm:text-lg lg:mx-0"
            >
              {SITE_CONFIG.heroDescription}
            </motion.p>

            {/* CTAs — Primary Caramel, Secondary Vanilla Cream */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: shouldReduceMotion ? 0 : 0.75 }}
              className="mt-7 flex flex-col items-center justify-center gap-3.5 sm:flex-row lg:justify-start"
            >
              <MagneticButton
                onClick={() => scrollToSection('#menu')}
                className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full border-2 border-[#795D4B] bg-[#C9955C] px-7 py-3.5 font-display text-base font-bold text-[#49352D] sticker-shadow transition-colors hover:bg-[#AD7946] hover:text-[#FFFAF2] sm:w-auto"
              >
                <span>Explore Our Menu</span>
                <span aria-hidden="true">→</span>
              </MagneticButton>

              <MagneticButton
                onClick={() => scrollToSection('#find-us')}
                className="inline-flex min-h-[52px] w-full items-center justify-center gap-2 rounded-full border-2 border-[#795D4B] bg-[#FFFAF2] px-7 py-3.5 font-display text-base font-bold text-[#49352D] sticker-shadow transition-colors hover:bg-[#F4E8D5] sm:w-auto"
              >
                <span>Find Our Little Corner</span>
                <span aria-hidden="true">♡</span>
              </MagneticButton>
            </motion.div>

            {/* Handwritten trust note with mascot badges */}
            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: shouldReduceMotion ? 0 : 0.9 }}
              className="mt-6 flex flex-wrap items-center justify-center gap-3 lg:justify-start"
            >
              <span className="inline-flex -space-x-2">
                <img
                  src={SITE_CONFIG.mascots.bubu}
                  alt="Cocomoco Cart white bear mascot"
                  width={32}
                  height={32}
                  className="h-8 w-8 rounded-full border-2 border-[#795D4B] bg-[#FFFAF2] object-contain p-0.5"
                />
                <img
                  src={SITE_CONFIG.mascots.dudu}
                  alt="Cocomoco Cart brown bear mascot"
                  width={32}
                  height={32}
                  className="h-8 w-8 rounded-full border-2 border-[#795D4B] bg-[#FFFAF2] object-contain p-0.5"
                />
              </span>
              <span className="font-hand text-xl font-bold text-[#795D4B]">
                {SITE_CONFIG.brandWorldSubtitle} • {SITE_CONFIG.tagline}
              </span>
            </motion.div>
          </div>

          {/* RIGHT / BOTTOM VISUAL COLLAGE — Dedicated Mobile + Desktop Focal Mousse Showcase */}
          <div className="relative lg:col-span-6">
            {/* MOBILE-FIRST COMPOSITION (< lg) */}
            <div className="relative mx-auto max-w-sm lg:hidden">
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.25 }}
                className="relative rounded-[2.2rem] border-2 border-[#795D4B] bg-[#F4E8D5] p-3.5 sticker-shadow"
              >
                {/* Handwritten sticker tag */}
                <div className="absolute -top-4 left-4 z-20 -rotate-3 rounded-full border-2 border-[#795D4B] bg-[#E8C98D] px-3.5 py-1 font-hand text-lg font-bold text-[#49352D] sticker-shadow-sm">
                  Made with love ♡
                </div>

                {/* Bear mascot sitting on top-right corner of frame */}
                <motion.div
                  initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ type: 'spring', stiffness: 240, damping: 18, delay: 0.45 }}
                  className="coco-float absolute -right-3 -top-7 z-20 h-16 w-16 overflow-hidden rounded-full border-2 border-[#795D4B] bg-[#FFFAF2] p-1 sticker-shadow-sm"
                  style={{ '--float-dur': '4.4s', '--float-rot': '6deg' } as React.CSSProperties}
                >
                  <img
                    src={SITE_CONFIG.mascots.bubu}
                    alt="Cocomoco Cart mascot waving beside the mousse cup"
                    width={64}
                    height={64}
                    className="h-full w-full object-contain"
                  />
                </motion.div>

                {/* Main LCP hero photo */}
                <div className="overflow-hidden rounded-[1.6rem] border-2 border-[#795D4B] bg-[#FFF5E8]">
                  <img
                    src="/images/kitkat-choco-mousse.jpg"
                    alt="Cocomoco Cart KitKat Choco Mousse cup"
                    fetchPriority="high"
                    width={600}
                    height={750}
                    className="aspect-[4/4.3] w-full object-cover"
                  />
                </div>

                {/* Overlapping triple mini-cup strip on mobile */}
                <div className="mt-3 grid grid-cols-3 gap-2">
                  <div className="overflow-hidden rounded-2xl border-2 border-[#795D4B] bg-[#FFFAF2] p-1">
                    <img
                      src="/images/oreo-velvet-mousse.jpg"
                      alt="Oreo Velvet Mousse cup"
                      width={240}
                      height={300}
                      className="aspect-square w-full rounded-xl object-cover"
                    />
                    <p className="mt-1 text-center font-display text-[11px] font-bold text-[#49352D]">
                      Oreo Velvet
                    </p>
                  </div>
                  <div className="overflow-hidden rounded-2xl border-2 border-[#795D4B] bg-[#F6E7C9] p-1">
                    <img
                      src="/images/mango-vanilla-mousse.jpg"
                      alt="Mango Vanilla Mousse cup"
                      width={240}
                      height={300}
                      className="aspect-square w-full rounded-xl object-cover"
                    />
                    <p className="mt-1 text-center font-display text-[11px] font-bold text-[#49352D]">
                      Mango Vanilla
                    </p>
                  </div>
                  <div className="overflow-hidden rounded-2xl border-2 border-[#795D4B] bg-[#EDF0E6] p-1">
                    <img
                      src="/images/tiramisu-cup.jpg"
                      alt="Tiramisu cup"
                      width={240}
                      height={300}
                      className="aspect-square w-full rounded-xl object-cover"
                    />
                    <p className="mt-1 text-center font-display text-[11px] font-bold text-[#49352D]">
                      Tiramisu
                    </p>
                  </div>
                </div>

                {/* Mascot mini badge at bottom */}
                <div className="mt-3 flex items-center justify-center gap-2 rounded-full border-2 border-[#795D4B] bg-[#FFFAF2] px-3 py-1">
                  <img
                    src={SITE_CONFIG.mascots.dudu}
                    alt="Cocomoco Cart bear mascot"
                    width={28}
                    height={28}
                    className="h-7 w-7 rounded-full border border-[#795D4B] bg-[#FFF5E8] object-contain p-0.5"
                  />
                  <span className="font-hand text-base font-bold text-[#795D4B]">
                    Cocomoco’s sweetest Maidan picks ♡
                  </span>
                </div>
              </motion.div>
            </div>

            {/* DESKTOP EDITORIAL COLLAGE (>= lg) */}
            <div className="relative hidden min-h-[550px] lg:block">
              {/* Warm Milk Cream & Honey Beige arch backdrop */}
              <div
                aria-hidden="true"
                className="absolute inset-x-10 bottom-2 top-8 rounded-t-[14rem] rounded-b-[3rem] border-2 border-[#795D4B] bg-gradient-to-b from-[#F4E8D5] via-[#FFF5E8] to-[#E8C98D]/55"
              />

              {/* Primary floating KitKat cup */}
              <motion.div
                style={{ x: cupPrimaryX, y: cupPrimaryY }}
                initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.85, y: 24 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ type: 'spring', stiffness: 200, damping: 20, delay: 0.25 }}
                className="relative z-20 mx-auto w-[300px] pt-4"
              >
                <motion.div
                  animate={shouldReduceMotion ? undefined : { y: [0, -10, 0] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                  className="relative rounded-[2.2rem] border-2 border-[#795D4B] bg-[#FFFAF2] p-2.5 sticker-shadow"
                >
                  <img
                    src="/images/kitkat-choco-mousse.jpg"
                    alt="KitKat Choco Mousse dessert cup"
                    fetchPriority="high"
                    width={600}
                    height={750}
                    className="aspect-[3/3.7] w-full rounded-[1.7rem] object-cover"
                  />
                  <div className="mt-2 flex items-center justify-between px-2 pb-1">
                    <span className="font-display text-sm font-bold text-[#49352D]">
                      KitKat Choco Mousse
                    </span>
                    <span className="rounded-full bg-[#F4E8D5] px-2.5 py-0.5 font-hand text-base font-bold text-[#795D4B]">
                      crunchy!
                    </span>
                  </div>
                </motion.div>
              </motion.div>

              {/* Floating Secondary Left: Oreo Velvet + mascot */}
              <motion.div
                style={{ x: cupSecondaryX, y: cupSecondaryY }}
                initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.8, x: -30 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                transition={{ type: 'spring', stiffness: 200, damping: 20, delay: 0.42 }}
                className="absolute -left-6 bottom-24 z-30 w-40 -rotate-6 xl:-left-8"
              >
                <motion.div
                  animate={shouldReduceMotion ? undefined : { y: [0, 9, 0] }}
                  transition={{ duration: 5.2, repeat: Infinity, ease: 'easeInOut' }}
                  className="relative rounded-[1.6rem] border-2 border-[#795D4B] bg-[#F4E8D5] p-2 sticker-shadow"
                >
                  <div className="absolute -left-5 -top-7 h-14 w-14 overflow-hidden rounded-full border-2 border-[#795D4B] bg-[#FFFAF2] p-1 shadow-sm transition-transform hover:scale-110">
                    <img
                      src={SITE_CONFIG.mascots.bubu}
                      alt="Cocomoco Cart mascot beside Oreo Velvet cup"
                      width={56}
                      height={56}
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <img
                    src="/images/oreo-velvet-mousse.jpg"
                    alt="Oreo Velvet Mousse cup"
                    width={320}
                    height={400}
                    className="aspect-[4/4.3] w-full rounded-[1.1rem] object-cover"
                  />
                  <p className="mt-1.5 text-center font-display text-xs font-bold text-[#49352D]">
                    Oreo Velvet ♡
                  </p>
                </motion.div>
              </motion.div>

              {/* Floating Secondary Right: Mango Vanilla + mascot */}
              <motion.div
                style={{ x: cupSecondaryX, y: cupPrimaryY }}
                initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.8, x: 30 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                transition={{ type: 'spring', stiffness: 200, damping: 20, delay: 0.52 }}
                className="absolute -right-2 top-16 z-30 w-44 rotate-6"
              >
                <motion.div
                  animate={shouldReduceMotion ? undefined : { y: [0, -8, 0] }}
                  transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                  className="relative rounded-[1.6rem] border-2 border-[#795D4B] bg-[#F6E7C9] p-2 sticker-shadow"
                >
                  <div className="absolute -right-4 -top-7 h-14 w-14 overflow-hidden rounded-full border-2 border-[#795D4B] bg-[#FFFAF2] p-1 shadow-sm transition-transform hover:scale-110">
                    <img
                      src={SITE_CONFIG.mascots.dudu}
                      alt="Cocomoco Cart mascot beside Mango Vanilla cup"
                      width={56}
                      height={56}
                      className="h-full w-full object-contain"
                    />
                  </div>
                  <img
                    src="/images/mango-vanilla-mousse.jpg"
                    alt="Mango Vanilla Mousse cup"
                    width={320}
                    height={400}
                    className="aspect-[4/4.3] w-full rounded-[1.1rem] object-cover"
                  />
                  <p className="mt-1.5 text-center font-display text-xs font-bold text-[#49352D]">
                    Mango Vanilla ☀
                  </p>
                </motion.div>
              </motion.div>

              {/* Handwritten annotation + Made with love sticker */}
              <motion.div
                style={{ x: stickerX, y: stickerY }}
                className="pointer-events-none absolute left-4 top-6 z-30"
              >
                <div
                  className="coco-float rounded-2xl border-2 border-[#795D4B] bg-[#E8C98D] px-3.5 py-1.5 font-hand text-xl font-bold text-[#49352D] sticker-shadow-sm"
                  style={{ '--float-rot': '-6deg' } as React.CSSProperties}
                >
                  Made with love ♡
                </div>
              </motion.div>

              <motion.div
                style={{ x: stickerX, y: cupSecondaryY }}
                className="pointer-events-none absolute right-6 bottom-5 z-30"
              >
                <div
                  className="coco-float flex items-center gap-2 rounded-full border-2 border-[#795D4B] bg-[#EDF0E6] px-3.5 py-1.5 font-hand text-lg font-bold text-[#49352D] sticker-shadow-sm"
                  style={{ '--float-rot': '3deg', '--float-dur': '3.8s' } as React.CSSProperties}
                >
                  <CuteStrawberry className="h-6 w-6" />
                  <span>+ Tiramisu too!</span>
                </div>
              </motion.div>

              {/* Independent floating decorative doodles */}
              <div
                className="coco-float pointer-events-none absolute right-24 top-0 z-10"
                style={{ '--float-dur': '3.6s', '--float-rot': '12deg' } as React.CSSProperties}
              >
                <CuteCherry className="h-11 w-11" />
              </div>
              <div
                className="coco-float pointer-events-none absolute left-8 top-44 z-10"
                style={{ '--float-dur': '4.2s', '--float-delay': '0.6s' } as React.CSSProperties}
              >
                <CuteHeart className="h-9 w-9" fill="#A9B59A" />
              </div>
              <div
                className="coco-float pointer-events-none absolute right-2 bottom-28 z-10"
                style={{ '--float-dur': '3.4s', '--float-delay': '0.3s' } as React.CSSProperties}
              >
                <CuteSparkle className="h-9 w-9" fill="#E8C98D" />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom wavy transition into Caramel Marquee */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0">
        <WavyDivider fill="#C9955C" className="h-8 w-full sm:h-12" />
      </div>
    </section>
  );
};
