import React, { useMemo, useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { Check, Copy, ExternalLink, Minus, PartyPopper, Plus, Send } from 'lucide-react';
import { CuteCherry, CuteSparkle, WavyDivider } from './Doodles';
import { MagneticButton, ScrollReveal } from './MotionPrimitives';
import { buildWhatsAppUrl, SITE_CONFIG } from '../config/siteConfig';

export const BulkOrderSection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const availableProducts = useMemo(
    () => SITE_CONFIG.products.filter((p) => p.available),
    []
  );

  const [customerName, setCustomerName] = useState('');
  const [whatsappPhone, setWhatsappPhone] = useState('');
  const [quantities, setQuantities] = useState<Record<string, number>>(() =>
    Object.fromEntries(availableProducts.map((p) => [p.id, 0]))
  );
  const [eventDate, setEventDate] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [submittedUrl, setSubmittedUrl] = useState<string | null>(null);
  const [submittedText, setSubmittedText] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const setProductQty = (id: string, nextValue: number) => {
    const safe = Number.isNaN(nextValue) ? 0 : Math.max(0, Math.min(999, Math.floor(nextValue)));
    setQuantities((prev) => ({ ...prev, [id]: safe }));
  };

  const adjustProductQty = (id: string, delta: number) => {
    setQuantities((prev) => {
      const current = prev[id] ?? 0;
      return { ...prev, [id]: Math.max(0, Math.min(999, current + delta)) };
    });
  };

  const selectedItems = availableProducts
    .map((p) => ({ product: p, qty: quantities[p.id] ?? 0 }))
    .filter((item) => item.qty > 0);

  const totalCups = selectedItems.reduce((sum, item) => sum + item.qty, 0);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!customerName.trim()) {
      setError('Please enter your name so we know who to celebrate with!');
      return;
    }
    if (!whatsappPhone.trim() || whatsappPhone.replace(/\D/g, '').length < 8) {
      setError('Please enter a valid WhatsApp number so we can reply quickly.');
      return;
    }
    if (selectedItems.length === 0 || totalCups <= 0) {
      setError('Add cup quantities for at least one mousse flavour below!');
      return;
    }

    const orderLines = selectedItems.map(
      ({ product, qty }) => `• ${qty} ${qty === 1 ? 'cup' : 'cups'} × ${product.name}`
    );

    const formattedText = [
      'Hi COCOMOCO CART! ♡ Bulk Order Enquiry',
      `Name: ${customerName.trim()}`,
      `WhatsApp: ${whatsappPhone.trim()}`,
      'Order Breakdown:',
      ...orderLines,
      `Total Cups: ${totalCups} ${totalCups === 1 ? 'cup' : 'cups'}`,
      `Event Date: ${eventDate || 'Flexible / To be decided'}`,
      `Note: ${message.trim() || 'None'}`,
    ].join('\n');

    const waUrl = buildWhatsAppUrl(formattedText);
    setSubmittedText(formattedText);
    setSubmittedUrl(waUrl);
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  const handleCopy = async () => {
    if (!submittedText) return;
    try {
      await navigator.clipboard.writeText(submittedText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // Ignore clipboard failure silently
    }
  };

  return (
    <section
      id="bulk-orders"
      className="relative overflow-hidden bg-[#F4E8D5] pt-16 pb-20 sm:pt-24 sm:pb-28 coco-grain"
    >
      {/* Floating doodles */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <div
          className="coco-float absolute left-[5%] top-16"
          style={{ '--float-dur': '4.5s' } as React.CSSProperties}
        >
          <CuteCherry className="h-10 w-10 opacity-85" />
        </div>
        <div
          className="coco-float absolute right-[7%] bottom-24"
          style={{ '--float-dur': '5s', '--float-delay': '0.4s' } as React.CSSProperties}
        >
          <CuteSparkle className="h-9 w-9" fill="#A9B59A" />
        </div>
      </div>

      <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <ScrollReveal className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border-2 border-[#795D4B] bg-[#E8C98D] px-4 py-1 font-hand text-xl font-bold text-[#49352D] sticker-shadow-sm">
            <PartyPopper className="h-4 w-4" aria-hidden="true" />
            Bulk &amp; Party Enquiries ♡
          </span>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-tight text-[#49352D] sm:text-5xl">
            PLANNING A LITTLE CELEBRATION?
          </h2>
          <p className="mt-3 font-editorial text-lg italic text-[#795D4B] sm:text-2xl">
            Birthdays, hangouts or just a reason to eat something sweet? Let Cocomoco make it
            sweeter!
          </p>
        </ScrollReveal>

        <ScrollReveal delay={0.1} className="mt-10">
          <div className="relative rounded-[2.4rem] border-2 border-[#795D4B] bg-[#FFFAF2] p-5 sticker-shadow sm:p-9">
            {/* Mascot Gift-Bag Crest Sticker */}
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border-2 border-[#795D4B] bg-[#FFF5E8] px-4 py-2.5">
              <div className="flex items-center gap-2.5">
                <img
                  src={SITE_CONFIG.mascots.logo}
                  alt="Cocomoco Cart mascot holding gift bag"
                  loading="lazy"
                  width={42}
                  height={42}
                  className="h-10 w-10 shrink-0 rounded-full border-2 border-[#795D4B] object-cover"
                />
                <span className="font-hand text-lg font-bold text-[#49352D] sm:text-xl">
                  Cocomoco’s celebration cups &amp; party boxes ♡
                </span>
              </div>
              <span className="rounded-full border border-[#795D4B] bg-[#E8C98D] px-3 py-0.5 font-display text-xs font-bold text-[#49352D]">
                Custom Mix
              </span>
            </div>

            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              {/* Name & WhatsApp Number */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="bulk-name"
                    className="mb-1.5 block font-display text-sm font-bold text-[#49352D]"
                  >
                    Your Name *
                  </label>
                  <input
                    id="bulk-name"
                    type="text"
                    required
                    autoComplete="name"
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="e.g. Riya Sen"
                    className="min-h-[48px] w-full rounded-2xl border-2 border-[#795D4B] bg-[#FFF5E8] px-4 py-2.5 text-base text-[#49352D] placeholder:text-[#795D4B]/55"
                  />
                </div>

                <div>
                  <label
                    htmlFor="bulk-phone"
                    className="mb-1.5 block font-display text-sm font-bold text-[#49352D]"
                  >
                    WhatsApp Number *
                  </label>
                  <input
                    id="bulk-phone"
                    type="tel"
                    inputMode="tel"
                    required
                    autoComplete="tel"
                    value={whatsappPhone}
                    onChange={(e) => setWhatsappPhone(e.target.value)}
                    placeholder="e.g. +91 98XXX XXXXX"
                    className="min-h-[48px] w-full rounded-2xl border-2 border-[#795D4B] bg-[#FFF5E8] px-4 py-2.5 text-base text-[#49352D] placeholder:text-[#795D4B]/55"
                  />
                </div>
              </div>

              {/* Per-Flavour Quantity Builder */}
              <fieldset>
                <div className="mb-2.5 flex flex-wrap items-baseline justify-between gap-2">
                  <legend className="font-display text-sm font-bold text-[#49352D]">
                    Pick Flavours &amp; Cups per Flavour *
                  </legend>
                  <span className="font-hand text-lg font-bold text-[#795D4B]">
                    Set exact cups for each item ♡
                  </span>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  {availableProducts.map((product) => {
                    const qty = quantities[product.id] ?? 0;
                    const active = qty > 0;

                    return (
                      <div
                        key={product.id}
                        className={`rounded-2xl border-2 border-[#795D4B] p-3.5 transition-colors ${
                          active
                            ? 'bg-[#E8C98D]/65 sticker-shadow-sm'
                            : 'bg-[#FFF5E8] hover:bg-[#F4E8D5]'
                        }`}
                      >
                        {/* Top: Thumbnail + Name + Active Check */}
                        <div className="flex items-center justify-between gap-2.5">
                          <div className="flex min-w-0 items-center gap-2.5">
                            <img
                              src={product.image}
                              alt=""
                              loading="lazy"
                              width={48}
                              height={48}
                              className="h-12 w-12 shrink-0 rounded-xl border-2 border-[#795D4B] object-cover"
                            />
                            <div className="min-w-0">
                              <p className="truncate font-display text-sm font-bold text-[#49352D] sm:text-base">
                                {product.shortName}
                              </p>
                              <p className="truncate text-xs text-[#795D4B]">
                                {product.flavorTag}
                              </p>
                            </div>
                          </div>

                          {active && (
                            <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 border-[#795D4B] bg-[#C9955C]">
                              <Check className="h-3.5 w-3.5 text-[#49352D]" aria-hidden="true" />
                            </span>
                          )}
                        </div>

                        {/* Bottom: Stepper + Quick-add pills */}
                        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                          <div className="inline-flex items-center rounded-full border-2 border-[#795D4B] bg-[#FFFAF2] p-0.5">
                            <motion.button
                              type="button"
                              whileTap={shouldReduceMotion ? undefined : { scale: 0.9 }}
                              onClick={() => adjustProductQty(product.id, -1)}
                              aria-label={`Decrease ${product.shortName} quantity`}
                              disabled={qty === 0}
                              className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[#49352D] transition-colors hover:bg-[#F4E8D5] disabled:opacity-35"
                            >
                              <Minus className="h-4 w-4" aria-hidden="true" />
                            </motion.button>

                            <input
                              type="number"
                              min={0}
                              max={999}
                              inputMode="numeric"
                              aria-label={`Cups of ${product.shortName}`}
                              value={qty === 0 ? '' : qty}
                              placeholder="0"
                              onChange={(e) => {
                                const raw = e.target.value;
                                setProductQty(product.id, raw === '' ? 0 : Number(raw));
                              }}
                              className="w-12 bg-transparent text-center font-display text-sm font-bold text-[#49352D] focus:outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
                            />

                            <motion.button
                              type="button"
                              whileTap={shouldReduceMotion ? undefined : { scale: 0.9 }}
                              onClick={() => adjustProductQty(product.id, 1)}
                              aria-label={`Increase ${product.shortName} quantity`}
                              className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#C9955C] text-[#49352D] transition-colors hover:bg-[#AD7946] hover:text-[#FFFAF2]"
                            >
                              <Plus className="h-4 w-4" aria-hidden="true" />
                            </motion.button>
                          </div>

                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => adjustProductQty(product.id, 5)}
                              className="min-h-[34px] rounded-full border border-[#795D4B] bg-[#FFFAF2] px-2.5 py-1 font-display text-xs font-bold text-[#49352D] transition-colors hover:bg-[#E8C98D]"
                            >
                              +5
                            </button>
                            <button
                              type="button"
                              onClick={() => adjustProductQty(product.id, 10)}
                              className="min-h-[34px] rounded-full border border-[#795D4B] bg-[#FFFAF2] px-2.5 py-1 font-display text-xs font-bold text-[#49352D] transition-colors hover:bg-[#E8C98D]"
                            >
                              +10
                            </button>
                            {active && (
                              <button
                                type="button"
                                onClick={() => setProductQty(product.id, 0)}
                                aria-label={`Clear ${product.shortName} quantity`}
                                className="min-h-[34px] rounded-full border border-[#795D4B]/50 bg-[#FFFAF2] px-2 py-1 text-[11px] font-bold text-[#795D4B] hover:bg-[#F4E8D5]"
                              >
                                Clear
                              </button>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>

                {/* Live Total & Breakdown Summary */}
                <div className="mt-3 rounded-2xl border-2 border-dashed border-[#795D4B]/45 bg-[#FFF5E8] px-4 py-2.5 text-sm text-[#49352D]">
                  {totalCups > 0 ? (
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-display font-bold">
                        Total: {totalCups} {totalCups === 1 ? 'cup' : 'cups'}
                      </span>
                      <span className="text-xs font-semibold text-[#795D4B] sm:text-sm">
                        {selectedItems
                          .map(({ product, qty }) => `${qty} × ${product.shortName}`)
                          .join('  •  ')}
                      </span>
                    </div>
                  ) : (
                    <span className="font-hand text-lg font-bold text-[#795D4B]">
                      Tap +5 / +10 or type cup counts for each flavour you want ♡
                    </span>
                  )}
                </div>
              </fieldset>

              {/* Event Date & Additional Message */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="bulk-date"
                    className="mb-1.5 block font-display text-sm font-bold text-[#49352D]"
                  >
                    Event Date
                  </label>
                  <input
                    id="bulk-date"
                    type="date"
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    className="min-h-[48px] w-full rounded-2xl border-2 border-[#795D4B] bg-[#FFF5E8] px-4 py-2.5 text-base text-[#49352D]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="bulk-message"
                    className="mb-1.5 block font-display text-sm font-bold text-[#49352D]"
                  >
                    Additional Message
                  </label>
                  <input
                    id="bulk-message"
                    type="text"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Occasion or preferred timing ♡"
                    className="min-h-[48px] w-full rounded-2xl border-2 border-[#795D4B] bg-[#FFF5E8] px-4 py-2.5 text-base text-[#49352D] placeholder:text-[#795D4B]/55"
                  />
                </div>
              </div>

              {/* Validation Error */}
              {error && (
                <p
                  role="alert"
                  className="rounded-2xl border-2 border-[#795D4B] bg-[#E8C98D] px-4 py-2.5 text-sm font-bold text-[#49352D]"
                >
                  {error}
                </p>
              )}

              {/* Submit CTA — Primary Caramel */}
              <div className="flex flex-col items-center justify-between gap-4 pt-1 sm:flex-row">
                <p className="font-hand text-xl font-bold text-[#795D4B]">
                  Opens directly in WhatsApp — zero checkout hassle!
                </p>

                <MagneticButton
                  type="submit"
                  className="inline-flex min-h-[54px] w-full items-center justify-center gap-2 rounded-full border-2 border-[#795D4B] bg-[#C9955C] px-8 py-3.5 font-display text-base font-bold text-[#49352D] sticker-shadow transition-colors hover:bg-[#AD7946] hover:text-[#FFFAF2] sm:w-auto"
                >
                  <Send className="h-4 w-4" aria-hidden="true" />
                  <span>Let&apos;s Make It Sweet ♡</span>
                </MagneticButton>
              </div>
            </form>

            {/* Prepared WhatsApp Preview / Fallback if popup blocked */}
            {submittedUrl && submittedText && (
              <motion.div
                initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-6 rounded-2xl border-2 border-[#795D4B] bg-[#FFF5E8] p-4"
              >
                <p className="font-display text-sm font-bold text-[#49352D]">
                  Your sweet enquiry is ready for WhatsApp! ♡
                </p>
                <pre className="mt-2 whitespace-pre-wrap rounded-xl border border-[#795D4B]/25 bg-[#FFFAF2] p-3 font-sans text-xs text-[#49352D]">
                  {submittedText}
                </pre>
                <div className="mt-3 flex flex-wrap gap-2.5">
                  <a
                    href={submittedUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border-2 border-[#795D4B] bg-[#C9955C] px-4 py-1.5 font-display text-xs font-bold text-[#49352D] hover:bg-[#AD7946] hover:text-[#FFFAF2]"
                  >
                    <span>Open WhatsApp Chat</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex min-h-[42px] items-center gap-1.5 rounded-full border-2 border-[#795D4B] bg-[#FFFAF2] px-4 py-1.5 font-display text-xs font-bold text-[#49352D] hover:bg-[#F4E8D5]"
                  >
                    {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
                    <span>{copied ? 'Copied!' : 'Copy Enquiry Text'}</span>
                  </button>
                </div>
              </motion.div>
            )}
          </div>
        </ScrollReveal>
      </div>

      <div className="pointer-events-none absolute inset-x-0 bottom-0">
        <WavyDivider fill="#EFE0C6" className="h-8 w-full sm:h-12" />
      </div>
    </section>
  );
};
