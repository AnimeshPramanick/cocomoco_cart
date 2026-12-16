import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { CuteHeart } from './Doodles';
import { SITE_CONFIG } from '../config/siteConfig';

const NAV_LINKS = [
  { label: 'Home', href: '#home', id: 'home' },
  { label: 'Our Menu', href: '#menu', id: 'menu' },
  { label: 'Our Story', href: '#story', id: 'story' },
  { label: 'Find Us', href: '#find-us', id: 'find-us' },
  { label: 'Bulk Orders', href: '#bulk-orders', id: 'bulk-orders' },
];

export const Navbar: React.FC = () => {
  const { scrollY } = useScroll();
  const shouldReduceMotion = useReducedMotion();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [hoveredLink, setHoveredLink] = useState<string | null>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  useMotionValueEvent(scrollY, 'change', (latest) => {
    setScrolled(latest > 36);
  });

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileOpen) {
        setMobileOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleLinkClick = (href: string) => {
    setMobileOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: shouldReduceMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-6 sm:pt-4">
      <nav
        aria-label="Primary navigation"
        className={`mx-auto flex max-w-6xl items-center justify-between rounded-full px-3.5 py-2 transition-all duration-300 sm:px-5 ${
          scrolled
            ? 'border-2 border-[#795D4B] bg-[#FFF5E8]/95 shadow-[0_10px_28px_-10px_rgba(121,93,75,0.28)] backdrop-blur-md'
            : 'border-2 border-[#795D4B]/30 bg-[#FFF5E8]/85 shadow-[0_8px_22px_-12px_rgba(121,93,75,0.2)] backdrop-blur-sm'
        }`}
      >
        {/* Brand Logo with supplied mascot crest */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('#home');
          }}
          className="group flex items-center gap-2 rounded-full py-0.5 pr-2 font-display text-sm font-bold tracking-tight text-[#49352D] sm:gap-2.5 sm:text-lg"
        >
          <img
            src={SITE_CONFIG.mascots.logo}
            alt="Cocomoco Cart mascot logo"
            width={40}
            height={40}
            className="h-9 w-9 shrink-0 rounded-full border-2 border-[#795D4B] object-cover transition-transform duration-300 group-hover:scale-105 sm:h-10 sm:w-10"
          />
          <span className="whitespace-nowrap">{SITE_CONFIG.brandName}</span>
          <motion.span
            animate={shouldReduceMotion ? undefined : { scale: [1, 1.18, 1], rotate: [0, -8, 8, 0] }}
            transition={{ duration: 2.8, repeat: Infinity, ease: 'easeInOut' }}
            className="inline-flex shrink-0"
          >
            <CuteHeart className="h-4 w-4 sm:h-5 sm:w-5" fill="#C9955C" />
          </motion.span>
        </a>

        {/* Desktop Nav Links */}
        <ul className="hidden items-center gap-0.5 lg:gap-1 md:flex">
          {NAV_LINKS.map((link) => {
            const isHovered = hoveredLink === link.id;
            return (
              <li key={link.id} className="relative">
                <a
                  href={link.href}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.href);
                  }}
                  onMouseEnter={() => setHoveredLink(link.id)}
                  onMouseLeave={() => setHoveredLink(null)}
                  className="relative inline-flex items-center whitespace-nowrap px-2.5 py-2 text-xs font-semibold text-[#49352D] transition-colors hover:text-[#795D4B] lg:px-3.5 lg:text-sm"
                >
                  <span className="relative z-10">{link.label}</span>
                  {isHovered && (
                    <motion.span
                      layoutId="nav-pill-underline"
                      transition={{ type: 'spring', stiffness: 380, damping: 28 }}
                      className="absolute inset-x-2 bottom-1 h-1.5 rounded-full bg-[#C9955C]"
                    />
                  )}
                </a>
              </li>
            );
          })}
        </ul>

        {/* Desktop Right Mini-CTA + Mobile Hamburger */}
        <div className="flex items-center gap-2">
          <a
            href="#find-us"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('#find-us');
            }}
            className="hidden items-center gap-1.5 whitespace-nowrap rounded-full border-2 border-[#795D4B] bg-[#C9955C] px-3 py-1.5 font-display text-xs font-semibold text-[#49352D] sticker-shadow-sm transition-all hover:-translate-y-0.5 hover:bg-[#AD7946] hover:text-[#FFFAF2] active:translate-y-0.5 md:inline-flex lg:px-4 lg:text-sm"
          >
            <span>Visit Maidan</span>
            <span aria-hidden="true">♡</span>
          </a>

          <button
            ref={menuButtonRef}
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#795D4B] bg-[#C9955C] text-[#49352D] sticker-shadow-sm transition-colors hover:bg-[#AD7946] active:scale-95 md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Dropdown Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -14, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: -12, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 340, damping: 26 }}
            className="mx-auto mt-2.5 max-w-6xl overflow-hidden rounded-3xl border-2 border-[#795D4B] bg-[#FFF5E8] p-4 shadow-[0_20px_40px_-15px_rgba(121,93,75,0.28)] md:hidden"
          >
            <ul className="flex flex-col gap-1.5">
              {NAV_LINKS.map((link, idx) => (
                <motion.li
                  key={link.id}
                  initial={shouldReduceMotion ? false : { opacity: 0, x: -12 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: shouldReduceMotion ? 0 : idx * 0.04 }}
                >
                  <a
                    href={link.href}
                    onClick={(e) => {
                      e.preventDefault();
                      handleLinkClick(link.href);
                    }}
                    className="flex min-h-[46px] items-center justify-between rounded-2xl px-4 py-2.5 font-display text-lg font-semibold text-[#49352D] transition-colors hover:bg-[#F4E8D5] active:bg-[#E8C98D]/55"
                  >
                    <span>{link.label}</span>
                    <span className="text-sm text-[#795D4B]" aria-hidden="true">
                      →
                    </span>
                  </a>
                </motion.li>
              ))}
            </ul>
            <div className="mt-3 flex items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-[#795D4B]/35 bg-[#F4E8D5] px-4 py-2.5 text-center font-hand text-lg font-bold text-[#49352D]">
              <span>{SITE_CONFIG.brandWorldSubtitle} — Maidan ♡</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
