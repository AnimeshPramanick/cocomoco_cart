import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { CuteCherry, CuteHeart, CuteMousseCup, CuteSparkle, WavyDivider } from './Doodles';
import { ScrollReveal } from './MotionPrimitives';

const BENEFITS = [
  {
    id: 'love',
    title: 'Made with Love ♡',
    description:
      'Every cup is whipped up with extra care and joy, so every spoonful feels like a warm little hug.',
    bg: '#FFFAF2',
    sticker: 'heartfelt!',
    renderIcon: () => <CuteHeart className="h-12 w-12" fill="#C9955C" />,
  },
  {
    id: 'creamy',
    title: 'Creamy Happiness',
    description:
      'Silky mousse layers, dreamy swirls and playful toppings crafted for pure dessert delight.',
    bg: '#FFF5E8',
    sticker: 'so dreamy',
    renderIcon: () => <CuteMousseCup className="h-12 w-12" accent="#E8C98D" />,
  },
  {
    id: 'moments',
    title: 'Little Moments, Big Smiles',
    description:
      'Sweet pick-me-ups made for after-class hangouts, cute dates, sunset strolls and candid stories.',
    bg: '#F6E7C9',
    sticker: 'happy vibes',
    renderIcon: () => <CuteSparkle className="h-12 w-12" fill="#C9955C" />,
  },
  {
    id: 'maidan',
    title: 'Your Sweetest Maidan Stop',
    description:
      'Spotting our little dessert cart out at Maidan turns an ordinary Kolkata evening into a core memory.',
    bg: '#EDF0E6',
    sticker: 'kolkata fave',
    renderIcon: () => <CuteCherry className="h-12 w-12" />,
  },
];

export const BenefitsSection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  return (
    <section className="relative overflow-hidden bg-[#F4E8D5] pt-16 pb-20 sm:pt-24 sm:pb-28">
      {/* Decorative floating shapes */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div
          className="coco-float absolute left-[6%] top-14 opacity-80"
          style={{ '--float-dur': '5s' } as React.CSSProperties}
        >
          <CuteSparkle className="h-9 w-9" fill="#FFFAF2" />
        </div>
        <div
          className="coco-float absolute right-[8%] top-20 opacity-85"
          style={{ '--float-dur': '4.4s', '--float-delay': '0.5s' } as React.CSSProperties}
        >
          <CuteHeart className="h-10 w-10" fill="#A9B59A" />
        </div>
      </div>

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#795D4B] bg-[#FFFAF2] px-4 py-1 font-hand text-xl font-bold text-[#49352D] sticker-shadow-sm">
            Why Everyone Loves Cocomoco
            <motion.span
              animate={shouldReduceMotion ? undefined : { scale: [1, 1.2, 1] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
              className="inline-block"
            >
              ♡
            </motion.span>
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#49352D] sm:text-5xl">
            SWEET VIBES IN EVERY CUP
          </h2>
          <p className="mt-3 text-base text-[#795D4B] sm:text-lg">
            Little things that make our Maidan dessert cart feel extra special.
          </p>
        </ScrollReveal>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
          {BENEFITS.map((item, idx) => (
            <motion.div
              key={item.id}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 26, scale: 0.95 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{
                duration: shouldReduceMotion ? 0 : 0.55,
                delay: shouldReduceMotion ? 0 : idx * 0.09,
                ease: [0.22, 1, 0.36, 1],
              }}
              whileHover={shouldReduceMotion ? undefined : { y: -6, rotate: idx % 2 === 0 ? -1 : 1 }}
              style={{ backgroundColor: item.bg }}
              className="relative flex flex-col items-start rounded-[2rem] border-2 border-[#795D4B] p-6 sticker-shadow"
            >
              <span className="absolute -top-3.5 right-5 rotate-3 rounded-full border-2 border-[#795D4B] bg-[#E8C98D] px-3 py-0.5 font-hand text-base font-bold text-[#49352D]">
                {item.sticker}
              </span>

              <div className="mb-4 inline-flex rounded-2xl border-2 border-[#795D4B] bg-[#FFF5E8] p-3 sticker-shadow-sm">
                {item.renderIcon()}
              </div>

              <h3 className="font-display text-xl font-bold text-[#49352D]">
                {item.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#49352D]/85 sm:text-base">
                {item.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0">
        <WavyDivider fill="#FFFAF2" className="h-8 w-full sm:h-12" />
      </div>
    </section>
  );
};
