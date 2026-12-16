import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { CuteHeart, CuteSparkle, CuteStrawberry, WashiTape, WavyDivider } from './Doodles';
import { ScrollReveal } from './MotionPrimitives';
import { SITE_CONFIG } from '../config/siteConfig';

export const StorySection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="story"
      className="relative overflow-hidden bg-[#FFFAF2] pt-16 pb-20 sm:pt-24 sm:pb-28 coco-grain"
    >
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Scrapbook Polaroid Collage */}
          <div className="relative mx-auto w-full max-w-md lg:col-span-6 lg:max-w-none">
            <div className="relative grid grid-cols-12 items-center gap-3 sm:gap-4">
              {/* Main tilted Polaroid 1 */}
              <motion.figure
                initial={shouldReduceMotion ? false : { opacity: 0, y: 28, rotate: -6 }}
                whileInView={{ opacity: 1, y: 0, rotate: -3 }}
                viewport={{ once: true, amount: 0.2 }}
                whileHover={shouldReduceMotion ? undefined : { rotate: 0, scale: 1.02 }}
                transition={{ type: 'spring', stiffness: 220, damping: 18 }}
                className="relative col-span-7 rounded-2xl border-2 border-[#795D4B] bg-[#FFF5E8] p-2.5 pb-6 sticker-shadow sm:p-3 sm:pb-8"
              >
                <WashiTape
                  color="#E8C98D"
                  className="absolute -top-3.5 left-1/2 h-6 w-20 -translate-x-1/2 -rotate-3"
                />
                <img
                  src="/images/story-picnic.jpg"
                  alt="Mousse cups arranged on a picnic cloth in sunlit park grass"
                  loading="lazy"
                  width={500}
                  height={620}
                  className="aspect-[4/4.6] w-full rounded-xl border border-[#795D4B]/30 object-cover"
                />
                <figcaption className="mt-2.5 text-center font-hand text-xl font-bold text-[#49352D]">
                  sunny afternoons &amp; sweet cups ♡
                </figcaption>
              </motion.figure>

              {/* Secondary Polaroid 2 */}
              <motion.figure
                initial={shouldReduceMotion ? false : { opacity: 0, y: 36, rotate: 8 }}
                whileInView={{ opacity: 1, y: 18, rotate: 4 }}
                viewport={{ once: true, amount: 0.2 }}
                whileHover={shouldReduceMotion ? undefined : { rotate: 1, scale: 1.03 }}
                transition={{ type: 'spring', stiffness: 220, damping: 18, delay: 0.1 }}
                className="relative col-span-5 rounded-2xl border-2 border-[#795D4B] bg-[#FFF5E8] p-2 pb-5 sticker-shadow sm:p-2.5 sm:pb-7"
              >
                <WashiTape
                  color="#A9B59A"
                  className="absolute -top-3 left-1/2 h-5 w-16 -translate-x-1/2 rotate-2"
                />
                <img
                  src="/images/gallery-flatlay.jpg"
                  alt="Four layered mousse cups on cream linen with spoons"
                  loading="lazy"
                  width={420}
                  height={420}
                  className="aspect-square w-full rounded-xl border border-[#795D4B]/30 object-cover"
                />
                <figcaption className="mt-2 text-center font-hand text-lg font-bold text-[#49352D]">
                  our little lineup ✨
                </figcaption>
              </motion.figure>

              {/* Floating Scrapbook Doodles */}
              <div
                className="coco-float pointer-events-none absolute -left-3 -bottom-5 z-20"
                style={{ '--float-dur': '4s' } as React.CSSProperties}
              >
                <CuteStrawberry className="h-11 w-11" />
              </div>
              <div
                className="coco-float pointer-events-none absolute -right-2 -top-6 z-20"
                style={{ '--float-dur': '3.5s', '--float-delay': '0.4s' } as React.CSSProperties}
              >
                <CuteHeart className="h-9 w-9" fill="#C9955C" />
              </div>
            </div>
          </div>

          {/* Story Copy + Mascot Brand Crest */}
          <ScrollReveal className="lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border-2 border-[#795D4B] bg-[#E8C98D] px-4 py-1 font-hand text-xl font-bold text-[#49352D] sticker-shadow-sm">
              Our Little Story ✿
            </div>

            <h2 className="mt-4 font-display text-3xl leading-[1.08] font-bold tracking-tight text-[#49352D] sm:text-5xl">
              JUST TWO PEOPLE AND A WHOLE LOT OF SWEETNESS.
            </h2>

            <div className="relative mt-6 space-y-4 rounded-[2rem] border-2 border-[#795D4B] bg-[#FFF5E8] p-6 sticker-shadow sm:p-8">
              <p className="text-base leading-relaxed text-[#49352D]/90 sm:text-lg">
                Some of the sweetest things in life start with a simple idea.{' '}
                <strong className="font-bold text-[#795D4B]">Cocomoco Cart</strong> is our little
                dessert adventure, bringing creamy, dreamy treats to the streets of Kolkata.
              </p>
              <p className="text-base leading-relaxed text-[#49352D]/90 sm:text-lg">
                We&apos;re here to make your everyday moments a little more special, one cup at a
                time.
              </p>

              {/* Mascot Trio Companion Strip */}
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border-2 border-[#795D4B] bg-[#F4E8D5] p-3">
                <div className="flex items-center gap-2.5">
                  <div className="flex -space-x-2">
                    <img
                      src={SITE_CONFIG.mascots.bubu}
                      alt="Cocomoco Cart white bear mascot"
                      loading="lazy"
                      width={40}
                      height={40}
                      className="h-10 w-10 rounded-full border-2 border-[#795D4B] bg-[#FFFAF2] object-contain p-0.5"
                    />
                    <img
                      src={SITE_CONFIG.mascots.dudu}
                      alt="Cocomoco Cart brown bear mascot"
                      loading="lazy"
                      width={40}
                      height={40}
                      className="h-10 w-10 rounded-full border-2 border-[#795D4B] bg-[#FFFAF2] object-contain p-0.5"
                    />
                  </div>
                  <span className="font-hand text-lg font-bold text-[#49352D] sm:text-xl">
                    {SITE_CONFIG.brandWorldSubtitle} ♡
                  </span>
                </div>

                <img
                  src={SITE_CONFIG.mascots.logo}
                  alt="Cocomoco Cart emblem"
                  loading="lazy"
                  width={42}
                  height={42}
                  className="h-10 w-10 rounded-full border-2 border-[#795D4B] object-cover"
                />
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#795D4B] bg-[#FFFAF2] px-3.5 py-1 font-hand text-lg font-bold text-[#49352D]">
                  <CuteHeart className="h-4 w-4" fill="#C9955C" />
                  Kolkata, West Bengal
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#795D4B] bg-[#E8C98D] px-3.5 py-1 font-hand text-lg font-bold text-[#49352D]">
                  <CuteSparkle className="h-4 w-4" fill="#FFFAF2" />
                  One cup at a time
                </span>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0">
        <WavyDivider fill="#FFF5E8" className="h-8 w-full sm:h-12" />
      </div>
    </section>
  );
};
