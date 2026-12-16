import React from 'react';
import { MapPin, MessageCircle } from 'lucide-react';
import { CuteHeart, CuteSparkle, InstagramIcon } from './Doodles';
import { buildWhatsAppUrl, SITE_CONFIG } from '../config/siteConfig';

const FOOTER_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Our Menu', href: '#menu' },
  { label: 'Our Story', href: '#story' },
  { label: 'Find Us', href: '#find-us' },
  { label: 'Bulk Orders', href: '#bulk-orders' },
];

export const Footer: React.FC = () => {
  const whatsappUrl = buildWhatsAppUrl(
    'Hi Cocomoco Cart! ♡ Reaching out from your website!'
  );

  return (
    <footer className="relative overflow-hidden bg-[#F4E8D5] pt-12 pb-28 text-[#49352D] md:pb-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-[2.4rem] border-2 border-[#795D4B] bg-[#FFFAF2] p-7 sticker-shadow sm:p-10">
          <div className="grid gap-8 md:grid-cols-12">
            {/* Brand Column */}
            <div className="md:col-span-5">
              <div className="flex items-center gap-3">
                <img
                  src={SITE_CONFIG.mascots.logo}
                  alt="Cocomoco Cart crest logo"
                  loading="lazy"
                  width={56}
                  height={56}
                  className="h-14 w-14 shrink-0 rounded-full border-2 border-[#795D4B] object-cover"
                />
                <div>
                  <span className="block font-display text-2xl font-bold tracking-tight text-[#49352D]">
                    {SITE_CONFIG.brandName}
                  </span>
                  <span className="font-hand text-lg font-bold text-[#795D4B]">
                    {SITE_CONFIG.tagline}
                  </span>
                </div>
              </div>

              <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#49352D]/85 sm:text-base">
                Kolkata&apos;s cute little indie dessert cart serving creamy, dreamy mousse cups
                around Maidan.
              </p>

              <div className="mt-4 inline-flex items-center gap-2 rounded-full border-2 border-[#795D4B] bg-[#EDF0E6] px-3.5 py-1.5 text-xs font-bold text-[#49352D]">
                <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{SITE_CONFIG.cityLabel}</span>
              </div>
            </div>

            {/* Navigation Column */}
            <div className="md:col-span-3">
              <h3 className="font-display text-base font-bold uppercase tracking-wider text-[#795D4B]">
                Explore
              </h3>
              <ul className="mt-3 space-y-2">
                {FOOTER_LINKS.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#49352D]/90 transition-colors hover:text-[#795D4B] hover:underline decoration-[#C9955C] decoration-2 underline-offset-4 sm:text-base"
                    >
                      <span>{link.label}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Connect + Mascot Farewell Column */}
            <div className="md:col-span-4">
              <h3 className="font-display text-base font-bold uppercase tracking-wider text-[#795D4B]">
                Say Hi! ♡
              </h3>
              <div className="mt-3 flex flex-col gap-3">
                <a
                  href={SITE_CONFIG.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center gap-2.5 rounded-2xl border-2 border-[#795D4B] bg-[#C9955C] px-4 py-2.5 font-display text-sm font-bold text-[#49352D] transition-all hover:-translate-y-0.5 hover:bg-[#AD7946] hover:text-[#FFFAF2]"
                >
                  <InstagramIcon className="h-4 w-4 shrink-0" />
                  <span>Instagram ({SITE_CONFIG.instagramHandle})</span>
                </a>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center gap-2.5 rounded-2xl border-2 border-[#795D4B] bg-[#FFF5E8] px-4 py-2.5 font-display text-sm font-bold text-[#49352D] transition-all hover:-translate-y-0.5 hover:bg-[#F4E8D5]"
                >
                  <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>WhatsApp Us</span>
                </a>
              </div>

              {/* Mascot Farewell Hug Pill */}
              <div className="mt-4 flex items-center gap-2.5 rounded-2xl border-2 border-[#795D4B] bg-[#F4E8D5] p-2.5">
                <div className="flex shrink-0 -space-x-2">
                  <img
                    src={SITE_CONFIG.mascots.bubu}
                    alt="Cocomoco Cart white bear mascot waving goodbye"
                    loading="lazy"
                    width={36}
                    height={36}
                    className="h-9 w-9 rounded-full border-2 border-[#795D4B] bg-[#FFFAF2] object-contain p-0.5"
                  />
                  <img
                    src={SITE_CONFIG.mascots.dudu}
                    alt="Cocomoco Cart brown bear mascot waving goodbye"
                    loading="lazy"
                    width={36}
                    height={36}
                    className="h-9 w-9 rounded-full border-2 border-[#795D4B] bg-[#FFFAF2] object-contain p-0.5"
                  />
                </div>
                <span className="font-hand text-lg font-bold text-[#49352D]">
                  Sending you lots of sweet hugs! ♡
                </span>
              </div>
            </div>
          </div>

          {/* Bottom closing bar */}
          <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t-2 border-dashed border-[#795D4B]/30 pt-6 text-center sm:flex-row sm:text-left">
            <p className="flex items-center gap-1.5 font-hand text-xl font-bold text-[#49352D]">
              <span>Thanks for making life a little sweeter. ♡</span>
              <CuteSparkle className="h-5 w-5" fill="#E8C98D" />
            </p>
            <p className="flex items-center gap-1.5 text-xs font-semibold text-[#795D4B]">
              <span>© {new Date().getFullYear()} {SITE_CONFIG.brandName}. All rights reserved.</span>
              <CuteHeart className="h-4 w-4" fill="#C9955C" />
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
