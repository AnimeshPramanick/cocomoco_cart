import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Camera, ExternalLink } from 'lucide-react';
import { CuteHeart, CuteSparkle, InstagramIcon, WashiTape, WavyDivider } from './Doodles';
import { MagneticButton, ScrollReveal } from './MotionPrimitives';
import { SITE_CONFIG } from '../config/siteConfig';

export const GallerySection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section
      id="gallery"
      className="relative overflow-hidden bg-[#EFE0C6] pt-16 pb-20 sm:pt-24 sm:pb-28"
    >
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border-2 border-[#795D4B] bg-[#FFFAF2] px-4 py-1 font-hand text-xl font-bold text-[#49352D] sticker-shadow-sm">
            <Camera className="h-4 w-4 text-[#795D4B]" aria-hidden="true" />
            {SITE_CONFIG.instagramHandle}
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#49352D] sm:text-5xl">
            CAUGHT ON CAMERA ♡
          </h2>
          <p className="mt-3 font-editorial text-lg italic text-[#795D4B] sm:text-2xl">
            Sweet little frames from our dessert world.
          </p>
        </ScrollReveal>

        {/* Polaroid Scrapbook Grid */}
        <div className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-6 lg:gap-8">
          {SITE_CONFIG.galleryItems.map((item, idx) => (
            <motion.figure
              key={item.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 24, rotate: item.rotation * 1.4 }}
              whileInView={{ opacity: 1, y: 0, rotate: item.rotation }}
              viewport={{ once: true, amount: 0.15 }}
              whileHover={shouldReduceMotion ? undefined : { scale: 1.04, rotate: 0, y: -6 }}
              transition={{ type: 'spring', stiffness: 250, damping: 20, delay: shouldReduceMotion ? 0 : idx * 0.06 }}
              className="group relative rounded-2xl border-2 border-[#795D4B] bg-[#FFFAF2] p-2 pb-4 sticker-shadow sm:rounded-[1.6rem] sm:p-3 sm:pb-6"
            >
              {/* Washi tape on alternating frames */}
              {idx % 2 === 0 ? (
                <WashiTape
                  color={idx % 4 === 0 ? '#E8C98D' : '#A9B59A'}
                  className="absolute -top-3 left-1/2 z-10 h-5 w-16 -translate-x-1/2 -rotate-2 sm:w-20"
                />
              ) : (
                <motion.span
                  animate={shouldReduceMotion ? undefined : { rotate: [0, 12, -8, 0] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute -right-2 -top-3 z-10 rounded-full border-2 border-[#795D4B] bg-[#E8C98D] px-2.5 py-0.5 font-display text-[10px] font-bold tracking-wider text-[#49352D] sticker-shadow-sm sm:text-xs"
                >
                  {item.sticker}
                </motion.span>
              )}

              <div className="overflow-hidden rounded-xl border border-[#795D4B]/30 bg-[#FFF5E8]">
                <img
                  src={item.image}
                  alt={item.alt}
                  loading="lazy"
                  width={480}
                  height={560}
                  className="aspect-[4/4.4] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-108"
                />
              </div>

              <figcaption className="mt-2.5 flex items-center justify-between gap-1.5 px-1">
                <span className="truncate font-hand text-[15px] leading-snug font-bold text-[#49352D] sm:text-xl">
                  {item.caption}
                </span>
                {idx % 2 === 0 ? (
                  <CuteHeart className="h-4 w-4 shrink-0 sm:h-5 sm:w-5" fill="#C9955C" />
                ) : (
                  <CuteSparkle className="h-4 w-4 shrink-0 sm:h-5 sm:w-5" fill="#E8C98D" />
                )}
              </figcaption>
            </motion.figure>
          ))}
        </div>

        {/* Follow Instagram CTA — Primary Caramel */}
        <ScrollReveal delay={0.12} className="mt-12 text-center">
          <MagneticButton
            href={SITE_CONFIG.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[54px] items-center justify-center gap-2.5 rounded-full border-2 border-[#795D4B] bg-[#C9955C] px-8 py-3.5 font-display text-sm font-bold tracking-wide text-[#49352D] sticker-shadow transition-colors hover:bg-[#AD7946] hover:text-[#FFFAF2] sm:text-base"
          >
            <InstagramIcon className="h-5 w-5 shrink-0" />
            <span>FOLLOW OUR SWEET LITTLE WORLD</span>
            <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
          </MagneticButton>
        </ScrollReveal>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0">
        <WavyDivider fill="#F4E8D5" className="h-8 w-full sm:h-12" />
      </div>
    </section>
  );
};
