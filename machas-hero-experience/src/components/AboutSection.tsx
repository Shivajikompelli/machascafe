import React, { useEffect, useRef } from 'react';
import { onFrame } from '../lib/scroll-engine';
import { clamp } from '../lib/scroll-math';

export const AboutSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const leftPhotoRef = useRef<HTMLDivElement | null>(null);
  const rightPhotoRef = useRef<HTMLDivElement | null>(null);

  // Subtle architectural parallax depth as you scroll naturally (zero sticky scroll-jacking)
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    return onFrame(() => {
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight;
      if (rect.bottom < -120 || rect.top > vh + 120) return;

      const progress = clamp((vh - rect.top) / (vh + rect.height), 0, 1);
      const offset = (progress - 0.5) * 18;

      if (leftPhotoRef.current) {
        leftPhotoRef.current.style.transform = `translate3d(0, ${-offset}px, 0)`;
      }
      if (rightPhotoRef.current) {
        rightPhotoRef.current.style.transform = `translate3d(0, ${offset * 1.15}px, 0)`;
      }
    });
  }, []);

  return (
    <section
      ref={sectionRef}
      id="about"
      aria-labelledby="about-heading"
      className="bg-theme-champagne flex items-center border-t border-[#8F5A34]/18 text-[#2C1B10] lg:min-h-[100svh]"
    >
      <div className="mx-auto w-full max-w-[1320px] px-5 py-12 sm:px-10 lg:py-14">
        {/* -------- ELEGANT SINGLE-LINE EDITORIAL HEADLINE -------- */}
        <div className="grid grid-cols-1 items-end gap-4 lg:grid-cols-12">
          <h2
            id="about-heading"
            className="font-serif-accent text-[clamp(2.2rem,4.3vw,3.9rem)] font-medium leading-[1.02] tracking-[-0.025em] text-[#2C1B10] lg:col-span-8"
          >
            Good coffee{' '}
            <em className="font-normal italic text-[#8F5A34]">doesn&apos;t</em> hurry.
          </h2>

          <p className="max-w-sm text-xs leading-[1.65] text-[#2C1B10]/75 lg:col-span-4 lg:justify-self-end lg:pb-1 lg:text-right">
            An open-air neighbourhood café where European technique meets Hyderabadi comfort —
            without the noise or the rush.
          </p>
        </div>

        {/* -------- BALANCED 3-COLUMN ARCHITECTURAL SPREAD (FITS ONE VIEWPORT) -------- */}
        <div className="mt-7 grid grid-cols-1 items-start gap-8 lg:mt-9 lg:grid-cols-12 lg:gap-8">
          {/* LEFT: Architectural Courtyard Photograph with Vertical Margin Caption */}
          <div className="lg:col-span-4">
            <div ref={leftPhotoRef} className="relative flex items-start gap-2.5 will-change-transform">
              <div className="w-full overflow-hidden rounded-[2px] bg-[#C9B393]/40 p-1.5">
                <img
                  src="/assets/open_sitting.png"
                  alt="Macha's open-air bamboo courtyard lounge seating with glowing Macha's sign at night"
                  loading="lazy"
                  decoding="async"
                  className="cafe-photo-grade aspect-[4/4.4] max-h-[410px] w-full object-cover object-[52%_58%]"
                />
              </div>
              <span
                aria-hidden="true"
                className="font-mono-readout hidden shrink-0 select-none pt-1 text-[9px] uppercase tracking-[0.2em] text-[#4A2E1B]/55 [writing-mode:vertical-rl] sm:block"
              >
                FIG. 01 — COURTYARD AT DUSK
              </span>
            </div>
          </div>

          {/* CENTER: Drop-Cap Founder's Story + Ink-Stamp Logo Sign-Off */}
          <div className="lg:col-span-4 lg:pt-3">
            <p className="text-sm leading-[1.72] text-[#2C1B10]/85 sm:text-[14.5px]">
              <span className="font-serif-accent float-left mr-2.5 mt-1 text-5xl font-semibold leading-[0.78] text-[#4A2E1B]">
                M
              </span>
              acha is what Hyderabad calls the friend you never need an excuse to meet. When we
              opened beside Star Zudio on Sagar Ring Road, we didn&apos;t want another glass box
              built to turn tables fast. We wanted bamboo shade, warm evening air, and chairs you
              actually stay in.
            </p>

            <p className="mt-4 text-sm leading-[1.72] text-[#2C1B10]/80 sm:text-[14.5px]">
              So our kitchen refuses to choose between craft and comfort. Creamy Alfredo pasta and
              crispy Banglo chicken pockets leave the same pass as smoky grilled paneer, broccoli
              cheese pepper, and our original Indo-Chinese chilli chicken rice bowl — built for
              quiet daytime workspace hours, warm family dinners, corporate mixers, and courtyard
              celebrations alike.
            </p>

            {/* Spaces & Occasions tags */}
            <div className="mt-4 flex flex-wrap gap-1.5">
              {['Party Venue', 'Family Gatherings', 'Corporate Events', 'Café Workspace'].map(
                (label) => (
                  <span
                    key={label}
                    className="font-mono-readout rounded-full border border-[#4A2E1B]/22 bg-[#FAF6EE]/85 px-2.5 py-1 text-[9.5px] font-semibold uppercase tracking-[0.12em] text-[#4A2E1B]"
                  >
                    {label}
                  </span>
                ),
              )}
            </div>

            {/* Ink-seal sign-off */}
            <div className="mt-5 flex items-center gap-3.5 border-t border-[#4A2E1B]/18 pt-4">
              <img
                src="/assets/logo.png"
                alt="Macha's Coffee & Kitchen emblem"
                className="h-9 w-auto object-contain opacity-90"
              />
              <div>
                <p className="font-serif-accent text-sm italic text-[#4A2E1B]">
                  — The Macha&apos;s Family
                </p>
                <p className="font-mono-readout mt-0.5 text-[9px] uppercase tracking-[0.16em] text-[#4A2E1B]/60">
                  Saroornagar · Est. Hyderabad
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT: High-Pour Photo + Crisp Editorial Numerals */}
          <div className="flex flex-col justify-between gap-5 lg:col-span-4">
            <div ref={rightPhotoRef} className="will-change-transform">
              <div className="overflow-hidden rounded-[2px] bg-[#C9B393]/40 p-1.5">
                <img
                  src="/assets/cafe/17.jpeg"
                  alt="Macha's indoor café lounge with backlit wall arches, warm pendant lamp, and wooden cane seating"
                  loading="lazy"
                  decoding="async"
                  className="cafe-photo-grade aspect-[16/10] max-h-[240px] w-full object-cover object-[50%_78%]"
                />
              </div>
              <p className="font-mono-readout mt-2 flex items-center justify-between text-[9px] uppercase tracking-[0.18em] text-[#4A2E1B]/60">
                <span>FIG. 02 — INDOOR LOUNGE CORNER</span>
                <span>06:30 PM</span>
              </p>
            </div>

            {/* Stark unboxed editorial facts */}
            <dl className="grid grid-cols-2 gap-x-5 gap-y-4 border-t border-[#4A2E1B]/20 pt-4">
              <div>
                <dt className="font-serif-accent text-3xl font-medium leading-none tracking-[-0.02em] text-[#4A2E1B] tabular-nums">
                  4.7
                </dt>
                <dd className="mt-1.5 text-[11px] leading-snug text-[#2C1B10]/70">
                  Rated across 94 Google reviews in Saroornagar
                </dd>
              </div>

              <div>
                <dt className="font-serif-accent text-3xl font-medium leading-none tracking-[-0.02em] text-[#4A2E1B] tabular-nums">
                  12h
                </dt>
                <dd className="mt-1.5 text-[11px] leading-snug text-[#2C1B10]/70">
                  Open every single day, 11 AM to 11 PM
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
};
