import React, { useState } from 'react';
import { Pause, Play } from 'lucide-react';

const MARQUEE_PHRASES = [
  'MADE WITH LOVE ♡',
  'SERVED WITH HAPPINESS ✿',
  'LITTLE CUPS BIG HAPPINESS ♡',
  'SWEETEN YOUR DAY ✨',
];

export const Marquee: React.FC = () => {
  const [paused, setPaused] = useState(false);

  const renderRibbon = (reverse = false) => (
    <div className="coco-marquee-wrapper overflow-hidden py-3">
      <div
        className="coco-marquee-track items-center gap-6"
        data-paused={paused ? 'true' : 'false'}
        data-reverse={reverse ? 'true' : 'false'}
      >
        {[0, 1, 2, 3].map((repeatIdx) => (
          <div key={repeatIdx} className="flex shrink-0 items-center gap-6 pr-6">
            {MARQUEE_PHRASES.map((phrase, idx) => (
              <React.Fragment key={`${repeatIdx}-${idx}`}>
                <span className="font-display text-base font-bold tracking-wide text-[#49352D] sm:text-xl">
                  {phrase}
                </span>
                <span
                  aria-hidden="true"
                  className="inline-block h-2.5 w-2.5 rounded-full border-2 border-[#795D4B] bg-[#FFF5E8]"
                />
              </React.Fragment>
            ))}
          </div>
        ))}
      </div>
    </div>
  );

  return (
    <section
      aria-label="Cocomoco Cart spirit banner"
      className="relative overflow-hidden bg-[#C9955C] pb-1"
    >
      {/* Top Caramel Ribbon */}
      <div className="border-y-2 border-[#795D4B] bg-[#C9955C]">
        {renderRibbon(false)}
      </div>

      {/* Bottom Honey Beige Ribbon */}
      <div className="border-b-2 border-[#795D4B] bg-[#E8C98D]">
        {renderRibbon(true)}
      </div>

      {/* Accessible Pause/Play control (WCAG 2.2.2) */}
      <div className="absolute right-3 top-1/2 z-10 -translate-y-1/2 sm:right-5">
        <button
          type="button"
          onClick={() => setPaused((p) => !p)}
          aria-label={paused ? 'Play scrolling marquee' : 'Pause scrolling marquee'}
          className="inline-flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#795D4B] bg-[#FFF5E8] text-[#49352D] sticker-shadow-sm transition-transform hover:scale-105 active:scale-95"
        >
          {paused ? <Play className="h-4 w-4" /> : <Pause className="h-4 w-4" />}
        </button>
      </div>
    </section>
  );
};
