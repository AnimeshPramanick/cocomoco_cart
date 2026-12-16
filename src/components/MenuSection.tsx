import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useReducedMotion, useSpring, useTransform } from 'framer-motion';
import { Heart, MessageCircle, Sparkles } from 'lucide-react';
import { CuteHeart, CuteSparkle, WavyDivider } from './Doodles';
import { ScrollReveal } from './MotionPrimitives';
import { buildWhatsAppUrl, SITE_CONFIG, type DessertProduct } from '../config/siteConfig';

interface ProductCardProps {
  product: DessertProduct;
  index: number;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, index }) => {
  const shouldReduceMotion = useReducedMotion();
  const cardRef = useRef<HTMLDivElement>(null);

  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const rotateX = useSpring(useTransform(mouseY, [-0.5, 0.5], [7, -7]), {
    stiffness: 220,
    damping: 20,
  });
  const rotateY = useSpring(useTransform(mouseX, [-0.5, 0.5], [-7, 7]), {
    stiffness: 220,
    damping: 20,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion) return;
    if (typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches) return;
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const whatsappUrl = buildWhatsAppUrl(
    `Hi Cocomoco Cart! ♡ I'd love to check if ${product.name} is available today at Maidan and its price!`
  );

  return (
    <motion.article
      ref={cardRef}
      initial={shouldReduceMotion ? false : { opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: shouldReduceMotion ? 0 : 0.6,
        delay: shouldReduceMotion ? 0 : index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      style={
        shouldReduceMotion
          ? { backgroundColor: product.cardBg }
          : {
              rotateX,
              rotateY,
              transformPerspective: 900,
              backgroundColor: product.cardBg,
            }
      }
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      whileHover={shouldReduceMotion ? undefined : { y: -8 }}
      className="group relative flex h-full w-[82vw] shrink-0 snap-center flex-col rounded-[2.2rem] border-2 border-[#795D4B] p-4 sticker-shadow transition-shadow duration-300 hover:shadow-[0_24px_45px_-16px_rgba(121,93,75,0.28)] sm:w-auto sm:p-5"
    >
      {/* Top row: Made with love badge + warm sticker */}
      <div className="mb-3 flex items-center justify-between gap-2">
        <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#795D4B] bg-[#FFFAF2] px-3 py-1 text-xs font-bold text-[#49352D]">
          <Heart className="h-3.5 w-3.5 fill-[#C9955C] text-[#795D4B]" aria-hidden="true" />
          <span>Made with love</span>
        </span>

        <motion.span
          animate={shouldReduceMotion ? undefined : { rotate: [-3, 3, -3] }}
          transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut', delay: index * 0.3 }}
          style={{ backgroundColor: product.accentBg }}
          className="inline-flex items-center gap-1 rounded-full border-2 border-[#795D4B] px-3 py-1 font-hand text-base font-bold text-[#49352D] sticker-shadow-sm"
        >
          <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
          {product.stickerText}
        </motion.span>
      </div>

      {/* Product Photo Stage */}
      <div className="relative overflow-hidden rounded-[1.7rem] border-2 border-[#795D4B] bg-[#FFF5E8]">
        <img
          src={product.image}
          alt={product.imageAlt}
          loading="lazy"
          width={600}
          height={750}
          className="aspect-[4/4.3] w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105 group-hover:rotate-1"
        />

        {/* Floating decorative corner star/heart */}
        <div
          className="coco-float pointer-events-none absolute right-3 top-3"
          style={{ '--float-dur': '3.8s', '--float-delay': `${index * 0.25}s` } as React.CSSProperties}
        >
          {index % 2 === 0 ? (
            <CuteHeart className="h-7 w-7 drop-shadow" fill="#C9955C" />
          ) : (
            <CuteSparkle className="h-7 w-7 drop-shadow" fill="#E8C98D" />
          )}
        </div>

        {/* Handwritten label overlay pill */}
        <div className="absolute bottom-3 left-3 -rotate-2 rounded-full border-2 border-[#795D4B] bg-[#FFFAF2]/95 px-3 py-0.5 font-hand text-base font-bold text-[#49352D] shadow-sm">
          {product.handwrittenNote}
        </div>
      </div>

      {/* Product Info */}
      <div className="mt-4 flex flex-1 flex-col justify-between">
        <div>
          <span className="inline-block text-xs font-bold uppercase tracking-wider text-[#795D4B]">
            {product.flavorTag}
          </span>
          <h3 className="mt-1 font-display text-2xl font-bold tracking-tight text-[#49352D]">
            {product.name}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-[#49352D]/90 sm:text-base">
            {product.description}
          </p>
        </div>

        {/* Bottom bar: Editable Price Placeholder + Caramel WhatsApp Ask */}
        <div className="mt-5 flex items-center justify-between gap-2 border-t-2 border-dashed border-[#795D4B]/30 pt-4">
          <div>
            <span className="block text-[11px] font-bold uppercase tracking-wider text-[#795D4B]">
              Cup Price
            </span>
            <span className="font-display text-base font-bold text-[#49352D]">
              {product.priceLabel}
            </span>
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border-2 border-[#795D4B] bg-[#C9955C] px-4 py-2 font-display text-xs font-bold text-[#49352D] sticker-shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#AD7946] hover:text-[#FFFAF2] active:translate-y-0.5 sm:text-sm"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Check Today</span>
          </a>
        </div>
      </div>
    </motion.article>
  );
};

export const MenuSection: React.FC = () => {
  const products = SITE_CONFIG.products.filter((p) => p.available);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [activeSlide, setActiveSlide] = useState(0);

  const handleScroll = () => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const childWidth = el.firstElementChild?.clientWidth ?? 300;
    const index = Math.round(el.scrollLeft / (childWidth + 16));
    setActiveSlide(Math.min(products.length - 1, Math.max(0, index)));
  };

  return (
    <section
      id="menu"
      className="relative overflow-hidden bg-[#FFF5E8] pt-16 pb-20 sm:pt-24 sm:pb-28 coco-dots-warm"
    >
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Section Header + Mascot Sticker */}
        <ScrollReveal className="mx-auto max-w-2xl text-center">
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <span className="inline-flex items-center gap-2 rounded-full border-2 border-[#795D4B] bg-[#E8C98D] px-4 py-1 font-hand text-xl font-bold text-[#49352D] sticker-shadow-sm">
              Our Signature Cups ♡
            </span>

            <motion.div
              whileHover={{ scale: 1.05, rotate: -2 }}
              transition={{ type: 'spring', stiffness: 320, damping: 18 }}
              className="inline-flex items-center gap-2 rounded-full border-2 border-[#795D4B] bg-[#F4E8D5] py-1 pl-1.5 pr-3.5 sticker-shadow-sm"
            >
              <img
                src={SITE_CONFIG.mascots.bubu}
                alt="Cocomoco Cart mascot asking which cup is your favourite"
                width={32}
                height={32}
                className="h-8 w-8 rounded-full border border-[#795D4B] bg-[#FFFAF2] object-contain p-0.5"
              />
              <span className="font-hand text-lg font-bold text-[#49352D]">
                Which one is your favourite?
              </span>
            </motion.div>
          </div>

          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#49352D] sm:text-5xl">
            A LITTLE CUP OF HAPPINESS
          </h2>
          <p className="mt-3 font-editorial text-lg italic text-[#795D4B] sm:text-2xl">
            Meet your new favourite sweet obsession.
          </p>
        </ScrollReveal>

        {/* Mobile Horizontal Snap Carousel + Tablet/Desktop 2x2 Grid */}
        <div
          ref={scrollContainerRef}
          onScroll={handleScroll}
          className="no-scrollbar -mx-4 mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-6 sm:mx-0 sm:grid sm:grid-cols-2 sm:gap-7 sm:overflow-visible sm:px-0 sm:pb-0 lg:gap-9"
        >
          {products.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>

        {/* Mobile Carousel Dots Indicator */}
        <div className="mt-2 flex items-center justify-center gap-2 sm:hidden" aria-hidden="true">
          {products.map((product, idx) => (
            <span
              key={product.id}
              className={`h-2.5 rounded-full border border-[#795D4B] transition-all duration-300 ${
                activeSlide === idx ? 'w-7 bg-[#C9955C]' : 'w-2.5 bg-[#FFFAF2]'
              }`}
            />
          ))}
          <span className="ml-2 font-hand text-base font-bold text-[#795D4B]">
            swipe for more →
          </span>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0">
        <WavyDivider fill="#F4E8D5" className="h-8 w-full sm:h-12" />
      </div>
    </section>
  );
};
