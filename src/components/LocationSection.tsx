import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Clock, ExternalLink, MapPin, MessageCircle, Navigation, Phone } from 'lucide-react';
import { CuteHeart, CuteSparkle, WavyDivider } from './Doodles';
import { MagneticButton, ScrollReveal } from './MotionPrimitives';
import { buildWhatsAppUrl, SITE_CONFIG } from '../config/siteConfig';

export const LocationSection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();

  const checkLocationWhatsApp = buildWhatsAppUrl(
    "Hi Cocomoco Cart! ♡ Where around Maidan are you guys parked today, and what cups are available?"
  );

  return (
    <section
      id="find-us"
      className="relative overflow-hidden bg-[#FFF5E8] pt-16 pb-20 sm:pt-24 sm:pb-28 coco-dots-sage"
    >
      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-1.5 rounded-full border-2 border-[#795D4B] bg-[#F4E8D5] px-4 py-1 font-hand text-xl font-bold text-[#49352D] sticker-shadow-sm">
            Catch the Cart in Person! ♡
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#49352D] sm:text-5xl">
            FIND OUR LITTLE CORNER!
          </h2>
          <p className="mt-3 font-editorial text-lg italic text-[#795D4B] sm:text-2xl">
            Your next sweet obsession is closer than you think. Come find us at Maidan!
          </p>
        </ScrollReveal>

        <div className="mt-12 grid items-stretch gap-8 lg:grid-cols-12">
          {/* Illustrated Warm Paper & Sage Maidan Map Container */}
          <ScrollReveal className="lg:col-span-7">
            <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-[2.2rem] border-2 border-[#795D4B] bg-[#FFFAF2] p-4 sticker-shadow sm:p-6">
              {/* Top notice banner */}
              <div className="mb-4 flex flex-wrap items-center justify-between gap-2 rounded-2xl border-2 border-[#795D4B] bg-[#E8C98D] px-4 py-2.5">
                <span className="flex items-center gap-2 font-display text-xs font-bold uppercase tracking-wide text-[#49352D] sm:text-sm">
                  <Navigation className="h-4 w-4 shrink-0" aria-hidden="true" />
                  Moving Dessert Cart • No Fixed Shop
                </span>
                <span className="rounded-full border border-[#795D4B] bg-[#FFFAF2] px-2.5 py-0.5 font-hand text-base font-bold text-[#49352D]">
                  Maidan Area
                </span>
              </div>

              {/* Custom Illustrated Muted Sage Green Park Map of Maidan */}
              <div className="relative overflow-hidden rounded-[1.6rem] border-2 border-[#795D4B] bg-[#DCE2D2]">
                <svg
                  viewBox="0 0 640 380"
                  fill="none"
                  className="h-auto w-full"
                  role="img"
                  aria-label="Illustrated warm paper map showing Cocomoco Cart moving around the muted sage green lawns of Maidan, Kolkata"
                >
                  {/* Muted sage park landscape */}
                  <rect width="640" height="380" fill="#DCE2D2" />
                  <ellipse cx="180" cy="190" rx="145" ry="110" fill="#CCD5BE" />
                  <ellipse cx="470" cy="165" rx="135" ry="100" fill="#CCD5BE" />

                  {/* Maidan walking avenues / warm cream pathways with cocoa outlines */}
                  <path
                    d="M-20 265 C140 245, 250 185, 360 205 C470 225, 560 170, 660 140"
                    stroke="#FFF5E8"
                    strokeWidth="22"
                    strokeLinecap="round"
                  />
                  <path
                    d="M-20 265 C140 245, 250 185, 360 205 C470 225, 560 170, 660 140"
                    stroke="#795D4B"
                    strokeWidth="2"
                    strokeDasharray="6 6"
                  />
                  <path
                    d="M210 -10 C225 110, 290 190, 260 390"
                    stroke="#FFF5E8"
                    strokeWidth="16"
                    strokeLinecap="round"
                  />
                  <path
                    d="M440 -10 C430 130, 480 250, 430 390"
                    stroke="#FFF5E8"
                    strokeWidth="14"
                    strokeLinecap="round"
                  />

                  {/* Cute illustrated muted sage trees */}
                  {[
                    [95, 95],
                    [145, 72],
                    [535, 85],
                    [565, 275],
                    [110, 315],
                    [350, 310],
                  ].map(([cx, cy], idx) => (
                    <g key={idx}>
                      <circle cx={cx} cy={cy} r="22" fill="#A9B59A" stroke="#795D4B" strokeWidth="2" />
                      <circle cx={cx - 8} cy={cy - 6} r="10" fill="#BFC9B2" />
                    </g>
                  ))}

                  {/* Distant Kolkata heritage dome silhouette */}
                  <g opacity="0.82" transform="translate(468, 42)">
                    <path
                      d="M12 46 H92 V32 H78 V22 C78 14 66 8 52 8 C38 8 26 14 26 22 V32 H12 Z"
                      fill="#FFFAF2"
                      stroke="#795D4B"
                      strokeWidth="2"
                    />
                    <path d="M52 2 V9" stroke="#795D4B" strokeWidth="2" strokeLinecap="round" />
                  </g>

                  {/* Roaming radius zone around Maidan */}
                  <circle
                    cx="320"
                    cy="178"
                    r="82"
                    fill="#E8C98D"
                    fillOpacity="0.28"
                    stroke="#795D4B"
                    strokeWidth="2"
                    strokeDasharray="7 7"
                  />

                  {/* Cocoa Brown Map Labels */}
                  <text
                    x="320"
                    y="354"
                    textAnchor="middle"
                    fill="#49352D"
                    fontSize="16"
                    fontWeight="700"
                    fontFamily="Fredoka, sans-serif"
                  >
                    MAIDAN GREENS • KOLKATA
                  </text>
                  <text
                    x="320"
                    y="314"
                    textAnchor="middle"
                    fill="#795D4B"
                    fontSize="15"
                    fontWeight="700"
                    fontFamily="Caveat, cursive"
                  >
                    Exact spot shifts around Maidan daily ♡
                  </text>
                </svg>

                {/* Animated Bouncing Mascot + Caramel Location Pin Overlay */}
                <div className="pointer-events-none absolute left-1/2 top-[45%] -translate-x-1/2 -translate-y-1/2">
                  {!shouldReduceMotion && (
                    <motion.div
                      animate={{ scale: [0.9, 1.85], opacity: [0.55, 0] }}
                      transition={{ duration: 2, repeat: Infinity, ease: 'easeOut' }}
                      className="absolute inset-0 rounded-full bg-[#C9955C]"
                    />
                  )}
                  <motion.div
                    animate={shouldReduceMotion ? undefined : { y: [0, -10, 0] }}
                    transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                    className="relative flex flex-col items-center"
                  >
                    <div className="flex items-center gap-2 rounded-full border-2 border-[#795D4B] bg-[#FFFAF2] py-1 pl-1.5 pr-3 shadow-md">
                      <img
                        src={SITE_CONFIG.mascots.dudu}
                        alt="Cocomoco Cart mascot holding location pin"
                        width={32}
                        height={32}
                        className="h-8 w-8 rounded-full border border-[#795D4B] bg-[#FFF5E8] object-contain p-0.5"
                      />
                      <span className="font-display text-xs font-bold text-[#49352D] sm:text-sm">
                        Cocomoco Cart
                      </span>
                    </div>
                    <div className="mt-1 flex h-6 w-6 items-center justify-center rounded-full border-2 border-[#795D4B] bg-[#C9955C]">
                      <MapPin className="h-3.5 w-3.5 text-[#49352D]" aria-hidden="true" />
                    </div>
                  </motion.div>
                </div>
              </div>

              {/* Action Buttons: Caramel Primary Google Maps + Vanilla Cream Secondary WhatsApp */}
              <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                <MagneticButton
                  href={SITE_CONFIG.googleMapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full border-2 border-[#795D4B] bg-[#C9955C] px-6 py-3 font-display text-sm font-bold text-[#49352D] sticker-shadow-sm transition-colors hover:bg-[#AD7946] hover:text-[#FFFAF2] sm:text-base"
                >
                  <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Find Us on Google Maps</span>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                </MagneticButton>

                <MagneticButton
                  href={checkLocationWhatsApp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[50px] w-full items-center justify-center gap-2 rounded-full border-2 border-[#795D4B] bg-[#FFF5E8] px-6 py-3 font-display text-sm font-bold text-[#49352D] sticker-shadow-sm transition-colors hover:bg-[#F4E8D5] sm:text-base"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Check Today&apos;s Location</span>
                </MagneticButton>
              </div>
            </div>
          </ScrollReveal>

          {/* Warm Caramel & Cream Location Information Panel */}
          <ScrollReveal delay={0.12} className="flex flex-col justify-between gap-4 lg:col-span-5">
            {/* Daily Selling Hours: Cream card with Warm Caramel icon container */}
            <div className="rounded-[2rem] border-2 border-[#795D4B] bg-[#FFFAF2] p-6 sticker-shadow">
              <div className="flex items-start gap-3.5">
                <div className="shrink-0 rounded-2xl border-2 border-[#795D4B] bg-[#C9955C] p-3">
                  <Clock className="h-6 w-6 text-[#49352D]" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-[#49352D]">
                    Daily Selling Hours
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#795D4B] sm:text-base">
                    {SITE_CONFIG.sellingHours}
                  </p>
                </div>
              </div>
            </div>

            {/* Current Location Update: Warm Caramel-toned panel */}
            <div className="rounded-[2rem] border-2 border-[#795D4B] bg-[#F4E8D5] p-6 sticker-shadow">
              <div className="flex items-start gap-3.5">
                <div className="shrink-0 rounded-2xl border-2 border-[#795D4B] bg-[#E8C98D] p-3">
                  <MapPin className="h-6 w-6 text-[#49352D]" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-[#49352D]">
                    Current Location Update
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-[#49352D]/90 sm:text-base">
                    {SITE_CONFIG.currentLocationUpdate}
                  </p>
                  <p className="mt-2 font-hand text-lg font-bold text-[#795D4B]">
                    * {SITE_CONFIG.availabilityNote}
                  </p>
                </div>
              </div>
            </div>

            {/* Quick Ping / WhatsApp: Warm Honey-Caramel card */}
            <div className="rounded-[2rem] border-2 border-[#795D4B] bg-[#E8C98D]/45 p-6 sticker-shadow">
              <div className="flex items-start gap-3.5">
                <div className="shrink-0 rounded-2xl border-2 border-[#795D4B] bg-[#A9B59A] p-3">
                  <Phone className="h-6 w-6 text-[#49352D]" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-[#49352D]">
                    Quick Ping / WhatsApp
                  </h3>
                  <p className="mt-1 font-display text-base font-semibold text-[#49352D]">
                    {SITE_CONFIG.displayPhone}
                  </p>
                  <a
                    href={checkLocationWhatsApp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-1.5 text-sm font-bold text-[#49352D] underline decoration-[#795D4B] decoration-wavy underline-offset-4 hover:text-[#795D4B]"
                  >
                    Ask where we&apos;re parked right now →
                  </a>
                </div>
              </div>
            </div>

            <div className="flex items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-[#795D4B]/45 bg-[#FFFAF2] px-4 py-3 text-center font-hand text-xl font-bold text-[#49352D]">
              <CuteSparkle className="h-5 w-5 shrink-0" fill="#E8C98D" />
              <span>See you at Maidan with spoons ready!</span>
              <CuteHeart className="h-5 w-5 shrink-0" fill="#C9955C" />
            </div>
          </ScrollReveal>
        </div>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0">
        <WavyDivider fill="#F4E8D5" className="h-8 w-full sm:h-12" />
      </div>
    </section>
  );
};
