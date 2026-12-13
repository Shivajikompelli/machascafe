import React, { useEffect, useRef } from 'react';
import { onFrame } from '../lib/scroll-engine';
import { clamp } from '../lib/scroll-math';

const PILLARS = [
  {
    index: 'I',
    title: 'The Courtyard',
    copy: 'Bamboo pergolas, tall palms, and open Hyderabad skies beside Star Zudio — built for conversations that outlast the coffee.',
  },
  {
    index: 'II',
    title: 'The Kitchen',
    copy: 'Hand-sealed European ravioli and French ballotine sharing the pass with smoky grilled paneer and our original chilli chicken bowl.',
  },
  {
    index: 'III',
    title: 'The Pour',
    copy: 'Frothy South Indian brass-davara kaapi at ten in the morning, 16-hour cold brew by afternoon, and watermelon lychee fizz after dark.',
  },
];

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
      const offset = (progress - 0.5) * 34;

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
      className="border-t border-[#181512]/12 bg-[#F7F3EB] text-[#181512]"
    >
      <div className="mx-auto max-w-[1380px] px-5 pb-16 pt-10 sm:px-10 md:pb-24 md:pt-14">
        {/* -------- EDITORIAL BROADSHEET MASTHEAD RULE -------- */}
        <div className="flex flex-wrap items-center justify-between gap-2 border-y border-[#181512]/18 py-2.5 font-mono-readout text-[10px] uppercase tracking-[0.18em] text-[#181512]/65">
          <span>About · Macha&apos;s Coffee &amp; Kitchen</span>
          <span className="hidden sm:inline">Sagar Ring Road · Saroornagar, Hyderabad</span>
          <span>Daily 10:00 — 22:30</span>
        </div>

        {/* -------- MONUMENTAL EDITORIAL HEADLINE -------- */}
        <div className="mt-10 grid grid-cols-1 items-end gap-6 lg:mt-14 lg:grid-cols-12">
          <h2
            id="about-heading"
            className="font-serif-accent text-[clamp(2.8rem,7.2vw,6.4rem)] font-medium leading-[0.92] tracking-[-0.03em] text-[#181512] lg:col-span-9"
          >
            Good coffee{' '}
            <em className="font-normal italic text-[#1F3B28]">doesn&apos;t</em> hurry.
          </h2>

          <p className="max-w-xs text-xs leading-[1.7] text-[#181512]/70 lg:col-span-3 lg:pb-2 lg:text-right">
            An open-air neighbourhood café where European technique meets Hyderabadi comfort —
            without the noise or the rush.
          </p>
        </div>

        {/* -------- ASYMMETRIC 3-COLUMN ARCHITECTURAL SPREAD -------- */}
        <div className="mt-12 grid grid-cols-1 items-start gap-10 lg:mt-16 lg:grid-cols-12 lg:gap-8">
          {/* LEFT: Tall Architectural Courtyard Photograph with Vertical Margin Caption */}
          <div className="lg:col-span-4">
            <div ref={leftPhotoRef} className="relative flex items-start gap-2.5 will-change-transform">
              <div className="w-full overflow-hidden rounded-[2px] bg-[#DFD7C8]">
                <img
                  src="/assets/dishes/courtyard-pergola.jpg"
                  alt="Macha's open-air courtyard under warm bamboo pergolas at dusk"
                  loading="lazy"
                  decoding="async"
                  className="aspect-[3/4] w-full object-cover"
                />
              </div>
              <span
                aria-hidden="true"
                className="font-mono-readout hidden shrink-0 select-none pt-1 text-[9px] uppercase tracking-[0.2em] text-[#181512]/45 [writing-mode:vertical-rl] sm:block"
              >
                FIG. 01 — COURTYARD AT DUSK
              </span>
            </div>
          </div>

          {/* CENTER: Drop-Cap Founder's Story + Ink-Stamp Logo Sign-Off (Staggered Lower) */}
          <div className="lg:col-span-4 lg:pt-16">
            <p className="text-[15px] leading-[1.82] text-[#181512]/85 sm:text-base">
              <span className="font-serif-accent float-left mr-3 mt-1 text-6xl font-semibold leading-[0.78] text-[#1F3B28]">
                M
              </span>
              acha is what Hyderabad calls the friend you never need an excuse to meet. When we
              opened beside Star Zudio on Sagar Ring Road, we didn&apos;t want another glass box
              built to turn tables fast. We wanted bamboo shade, warm evening air, and chairs you
              actually stay in.
            </p>

            <p className="mt-5 text-[15px] leading-[1.82] text-[#181512]/80 sm:text-base">
              So our kitchen refuses to choose between craft and comfort. Hand-sealed European
              ravioli and French ballotine leave the same pass as smoky grilled paneer, broccoli
              cheese pepper, and our original Indo-Chinese chilli chicken rice bowl — always paired
              with a slow pour from the bar.
            </p>

            {/* Ink-seal sign-off */}
            <div className="mt-8 flex items-center gap-4 border-t border-[#181512]/15 pt-5">
              <img
                src="/assets/logo.png"
                alt="Macha's Coffee & Kitchen emblem"
                className="h-12 w-12 object-contain opacity-90 mix-blend-multiply"
              />
              <div>
                <p className="font-serif-accent text-base italic text-[#1F3B28]">
                  — The Macha&apos;s Family
                </p>
                <p className="font-mono-readout mt-0.5 text-[10px] uppercase tracking-[0.16em] text-[#181512]/50">
                  Saroornagar · Est. Hyderabad
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT: High-Pour Photo + Stark Editorial Numerals (No Card Boxes) */}
          <div className="flex flex-col justify-between gap-8 lg:col-span-4 lg:-mt-4">
            <div ref={rightPhotoRef} className="will-change-transform">
              <div className="overflow-hidden rounded-[2px] bg-[#DFD7C8]">
                <img
                  src="/assets/dishes/machas-coffee.jpg"
                  alt="High-pour South Indian filter coffee pulled frothy into a brass davara"
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
              <p className="font-mono-readout mt-2.5 flex items-center justify-between text-[9px] uppercase tracking-[0.18em] text-[#181512]/50">
                <span>FIG. 02 — BRASS DAVARA HIGH POUR</span>
                <span>10:00 AM</span>
              </p>
            </div>

            {/* Stark unboxed editorial facts */}
            <dl className="grid grid-cols-2 gap-x-6 gap-y-5 border-t border-[#181512]/18 pt-5">
              <div>
                <dt className="font-serif-accent text-4xl font-medium leading-none tracking-[-0.02em] text-[#1F3B28] tabular-nums">
                  4.7
                </dt>
                <dd className="mt-1.5 text-xs leading-snug text-[#181512]/65">
                  Rated across 94 Google reviews in Saroornagar
                </dd>
              </div>

              <div>
                <dt className="font-serif-accent text-4xl font-medium leading-none tracking-[-0.02em] text-[#1F3B28] tabular-nums">
                  12.5h
                </dt>
                <dd className="mt-1.5 text-xs leading-snug text-[#181512]/65">
                  Open every single day, 10 AM to 10:30 PM
                </dd>
              </div>
            </dl>
          </div>
        </div>

        {/* -------- BOTTOM HAIRLINE 3-PILLAR INDEX (Pure Print Typography, Zero Cards) -------- */}
        <div className="mt-16 grid grid-cols-1 divide-y divide-[#181512]/14 border-y border-[#181512]/18 md:mt-20 md:grid-cols-3 md:divide-x md:divide-y-0">
          {PILLARS.map((pillar) => (
            <div key={pillar.index} className="py-6 md:px-7 md:py-8 md:first:pl-0 md:last:pr-0">
              <div className="flex items-baseline gap-3">
                <span className="font-serif-accent text-sm italic text-[#1F3B28]">
                  {pillar.index}.
                </span>
                <h3 className="text-sm font-bold uppercase tracking-[0.12em] text-[#181512]">
                  {pillar.title}
                </h3>
              </div>
              <p className="mt-2.5 text-xs leading-[1.7] text-[#181512]/70 sm:text-[13px]">
                {pillar.copy}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
