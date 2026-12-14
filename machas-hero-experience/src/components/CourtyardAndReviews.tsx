import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  AnimatePresence,
  motion,
  useInView,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
  type PanInfo,
} from 'framer-motion';
import {
  Star,
  Trees,
  Car,
  Sun,
  ExternalLink,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import {
  COURTYARD_SPOTS,
  REVIEWS,
  type CourtyardSpot,
  type ReviewItem,
} from '../data/siteContent';

const GOOGLE_REVIEWS_URL =
  'https://www.google.com/maps/search/?api=1&query=Macha%27s+Coffee+and+Kitchen+Saroornagar+Sagar+Ring+Road+Hyderabad';

const VENUE_HIGHLIGHTS = [
  { icon: Trees, label: 'Open-Air Courtyard', detail: 'Bamboo pergolas & palm seating' },
  { icon: Car, label: 'Drive-Through & Parking', detail: 'Effortless curbside pickup' },
  { icon: Sun, label: '10 AM – 10:30 PM', detail: 'Sunlit mornings to starlit nights' },
];

const MobileCourtyardDeck: React.FC<{ spots: CourtyardSpot[] }> = ({ spots }) => {
  const deckRef = useRef<HTMLDivElement | null>(null);
  const inView = useInView(deckRef, { amount: 0.25 });
  const prefersReducedMotion = useReducedMotion();
  const [[activeIdx, direction], setActiveState] = useState<[number, number]>([0, 1]);
  const [pausedUntil, setPausedUntil] = useState(0);

  const step = useCallback(
    (dir: 1 | -1, isManual = false) => {
      setActiveState(([prev]) => [(prev + dir + spots.length) % spots.length, dir]);
      if (isManual) {
        setPausedUntil(Date.now() + 8000);
      }
    },
    [spots.length],
  );

  const jumpTo = (targetIdx: number) => {
    setActiveState(([prev]) => [targetIdx, targetIdx >= prev ? 1 : -1]);
    setPausedUntil(Date.now() + 8000);
  };

  // Gentle auto-cycle while visible on screen (pauses after swipe/tap)
  useEffect(() => {
    if (prefersReducedMotion || !inView) return;
    const timer = window.setInterval(() => {
      if (Date.now() < pausedUntil) return;
      step(1, false);
    }, 4600);
    return () => window.clearInterval(timer);
  }, [inView, pausedUntil, step, prefersReducedMotion]);

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x < -42 || info.velocity.x < -250) {
      step(1, true);
    } else if (info.offset.x > 42 || info.velocity.x > 250) {
      step(-1, true);
    }
  };

  const activeSpot = spots[activeIdx];
  const nextSpot = spots[(activeIdx + 1) % spots.length];
  const thirdSpot = spots[(activeIdx + 2) % spots.length];
  const globalNum = activeIdx + 4;

  return (
    <div ref={deckRef} className="mt-4 md:hidden">
      {/* 3D Fanned Polaroid Stack Stage */}
      <div className="relative mx-auto flex h-[390px] w-full max-w-[270px] items-center justify-center">
        {/* Back Card #3 (peeking left with subtle tilt) */}
        <motion.div
          key={`back-3-${thirdSpot.id}`}
          aria-hidden="true"
          animate={
            prefersReducedMotion
              ? undefined
              : { scale: 0.86, x: -22, y: 12, rotate: -5.5, opacity: 0.65 }
          }
          transition={{ type: 'spring', stiffness: 220, damping: 24 }}
          className="pointer-events-none absolute inset-0 rounded-[18px] bg-[#FAF3E6] p-2 pb-12 shadow-md ring-1 ring-[#8F5A34]/18"
        >
          <div className="h-full w-full overflow-hidden rounded-[12px] bg-[#2C1B10]">
            <img
              src={thirdSpot.image}
              alt=""
              loading="lazy"
              decoding="async"
              className="cafe-photo-grade h-full w-full object-cover opacity-80"
            />
          </div>
        </motion.div>

        {/* Back Card #2 (peeking right, ready to spring forward) */}
        <motion.div
          key={`back-2-${nextSpot.id}`}
          aria-hidden="true"
          animate={
            prefersReducedMotion
              ? undefined
              : { scale: 0.93, x: 20, y: 6, rotate: 4.5, opacity: 0.88 }
          }
          transition={{ type: 'spring', stiffness: 240, damping: 24 }}
          className="pointer-events-none absolute inset-0 rounded-[18px] bg-[#FAF3E6] p-2 pb-12 shadow-lg ring-1 ring-[#8F5A34]/22"
        >
          <div className="h-full w-full overflow-hidden rounded-[12px] bg-[#2C1B10]">
            <img
              src={nextSpot.image}
              alt=""
              loading="lazy"
              decoding="async"
              className="cafe-photo-grade h-full w-full object-cover opacity-90"
            />
          </div>
        </motion.div>

        {/* Front Active Draggable Polaroid (100% uncropped original vertical frame) */}
        <AnimatePresence mode="popLayout" custom={direction} initial={false}>
          <motion.figure
            key={activeSpot.id}
            drag="x"
            dragConstraints={{ left: 0, right: 0 }}
            dragElastic={0.28}
            onDragEnd={handleDragEnd}
            whileDrag={prefersReducedMotion ? undefined : { scale: 1.02 }}
            initial={
              prefersReducedMotion
                ? { opacity: 0 }
                : {
                    x: direction * 170,
                    rotate: direction * 9,
                    scale: 0.92,
                    opacity: 0,
                  }
            }
            animate={{ x: 0, rotate: 0, scale: 1, opacity: 1 }}
            exit={
              prefersReducedMotion
                ? { opacity: 0 }
                : {
                    x: -direction * 210,
                    rotate: -direction * 11,
                    scale: 0.9,
                    opacity: 0,
                  }
            }
            transition={{
              type: 'spring',
              stiffness: 260,
              damping: 25,
              mass: 0.85,
            }}
            className="relative z-20 flex h-full w-full cursor-grab touch-pan-y select-none flex-col rounded-[18px] bg-[#FAF3E6] p-2 pb-3 shadow-[0_22px_40px_-18px_rgba(74,46,27,0.34)] ring-1 ring-[#8F5A34]/28 active:cursor-grabbing"
          >
            <div className="relative min-h-0 flex-1 overflow-hidden rounded-[12px] bg-[#2C1B10]">
              <img
                src={activeSpot.image}
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 h-full w-full scale-115 object-cover opacity-35 blur-xl"
              />
              <img
                src={activeSpot.image}
                alt={`${activeSpot.title} — ${activeSpot.subtitle}`}
                draggable={false}
                className="cafe-photo-grade relative z-10 h-full w-full object-contain"
              />
              <span className="font-mono-readout absolute left-2.5 top-2.5 z-20 rounded-full bg-[#2C1B10]/70 px-2.5 py-0.5 text-[9px] font-semibold uppercase tracking-[0.14em] text-[#FAF3E6] backdrop-blur-sm">
                0{globalNum} · {activeSpot.mood}
              </span>
            </div>

            <figcaption className="mt-2.5 px-1">
              <p className="font-serif-accent truncate text-base font-semibold leading-tight text-[#2C1B10]">
                {activeSpot.title}
              </p>
              <p className="mt-0.5 truncate text-[11px] text-[#2C1B10]/65">
                {activeSpot.subtitle}
              </p>
            </figcaption>
          </motion.figure>
        </AnimatePresence>
      </div>

      {/* Controls + Animated Dots */}
      <div className="mx-auto mt-5 flex max-w-[270px] items-center justify-between gap-3">
        <button
          type="button"
          onClick={() => step(-1, true)}
          aria-label="Previous courtyard photo"
          className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#FAF3E6] text-[#4A2E1B] shadow-xs ring-1 ring-[#8F5A34]/25 transition active:scale-95"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        <div className="flex flex-col items-center gap-1">
          <div className="flex items-center gap-1.5">
            {spots.map((s, idx) => {
              const isCurrent = idx === activeIdx;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => jumpTo(idx)}
                  aria-label={`Show ${s.title}`}
                  className="flex min-h-[24px] cursor-pointer items-center px-0.5"
                >
                  <span
                    className={`block h-1.5 rounded-full transition-all duration-300 ${
                      isCurrent ? 'w-6 bg-[#4A2E1B]' : 'w-1.5 bg-[#4A2E1B]/25'
                    }`}
                  />
                </button>
              );
            })}
          </div>
          <span className="font-mono-readout text-[9px] uppercase tracking-[0.16em] text-[#4A2E1B]/65">
            Swipe · 0{globalNum} of 08
          </span>
        </div>

        <button
          type="button"
          onClick={() => step(1, true)}
          aria-label="Next courtyard photo"
          className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#FAF3E6] text-[#4A2E1B] shadow-xs ring-1 ring-[#8F5A34]/25 transition active:scale-95"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};

export const CourtyardSection: React.FC = () => {
  const [activeAccordion, setActiveAccordion] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  const heroArch = COURTYARD_SPOTS[0];
  const editorialPortrait = COURTYARD_SPOTS[1];
  const circularMedallion = COURTYARD_SPOTS[2];
  const lookbookSpots = COURTYARD_SPOTS.slice(3);

  return (
    <section
      id="courtyard"
      aria-labelledby="courtyard-heading"
      className="bg-theme-champagne border-t border-[#8F5A34]/18 px-5 py-12 text-[#2C1B10] sm:px-8 md:py-16"
    >
      <div className="mx-auto max-w-6xl">
        {/* -------- COMPACT SECTION HEADER -------- */}
        <div className="flex flex-col justify-between gap-3 lg:flex-row lg:items-end">
          <div>
            <p className="font-mono-readout flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.16em] text-[#8F5A34]">
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#4A2E1B]" />
              The Space · Saroornagar, Hyderabad
            </p>
            <h2
              id="courtyard-heading"
              className="mt-1.5 text-[clamp(1.8rem,3.8vw,2.9rem)] font-bold leading-[1.04] tracking-[-0.03em] text-[#2C1B10]"
            >
              Designed for{' '}
              <em className="font-serif-accent font-medium italic text-[#8F5A34]">open-air</em>{' '}
              evenings.
            </h2>
          </div>

          <p className="max-w-sm text-xs leading-relaxed text-[#2C1B10]/68 lg:text-right">
            Bamboo pergolas, sunset corner booths, a starlit palm staircase, and a calm indoor
            cane lounge.
          </p>
        </div>

        {/* ===================== CATALOG 01: ARCHITECTURAL SILHOUETTE TRIO ===================== */}
        <div className="mt-7 grid grid-cols-1 items-start gap-5 md:grid-cols-12 lg:gap-6">
          {/* 01 · PRIMARY HERO: Architectural Arch Frame */}
          <motion.figure
            initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="group md:col-span-6 lg:col-span-5"
          >
            <div className="rounded-t-[999px] rounded-b-[24px] bg-[#FAF3E6] p-2 pb-3 shadow-[0_18px_38px_-20px_rgba(74,46,27,0.24)] ring-1 ring-[#8F5A34]/20">
              <div className="relative aspect-[4/3.6] w-full overflow-hidden rounded-t-[999px] rounded-b-[18px] bg-[#D8C4A3]">
                <img
                  src={heroArch.image}
                  alt={`${heroArch.title} — ${heroArch.subtitle}`}
                  loading="lazy"
                  decoding="async"
                  style={{ objectPosition: heroArch.objectPosition ?? '50% 66%' }}
                  className="cafe-photo-grade h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-104"
                />
                <div className="pointer-events-none absolute inset-0 rounded-t-[999px] rounded-b-[18px] shadow-[inset_0_0_0_1px_rgba(44,27,16,0.1)]" />
              </div>

              <figcaption className="mt-2.5 flex items-baseline justify-between gap-2 px-2">
                <div className="min-w-0">
                  <p className="font-serif-accent truncate text-base font-semibold leading-tight text-[#2C1B10]">
                    {heroArch.title}
                  </p>
                  <p className="mt-0.5 truncate text-[11px] text-[#2C1B10]/65">
                    {heroArch.subtitle}
                  </p>
                </div>
                <span className="font-mono-readout shrink-0 text-[9.5px] font-semibold uppercase tracking-[0.14em] text-[#8F5A34]">
                  01 · {heroArch.mood}
                </span>
              </figcaption>
            </div>
          </motion.figure>

          {/* 02 · SECONDARY: Layered Editorial Portrait with Offset Golden-Sand Mat */}
          <motion.figure
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="group relative md:col-span-6 lg:col-span-4 lg:mt-5"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -inset-0.5 translate-x-1.5 translate-y-1.5 rounded-[22px] bg-[#D6B98C]/45 transition-transform duration-500 group-hover:translate-x-2 group-hover:translate-y-2"
            />

            <div className="relative rounded-[20px] bg-[#FAF3E6] p-2 pb-3 shadow-[0_14px_30px_-18px_rgba(74,46,27,0.22)] ring-1 ring-[#8F5A34]/20">
              <div className="relative aspect-[4/3.6] w-full overflow-hidden rounded-[14px] bg-[#D8C4A3]">
                <img
                  src={editorialPortrait.image}
                  alt={`${editorialPortrait.title} — ${editorialPortrait.subtitle}`}
                  loading="lazy"
                  decoding="async"
                  style={{ objectPosition: editorialPortrait.objectPosition ?? '50% 72%' }}
                  className="cafe-photo-grade h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-104"
                />
                <div className="pointer-events-none absolute inset-0 rounded-[14px] shadow-[inset_0_0_0_1px_rgba(44,27,16,0.1)]" />
              </div>

              <figcaption className="mt-2.5 px-1.5">
                <div className="flex items-center justify-between gap-2">
                  <p className="font-serif-accent truncate text-base font-semibold leading-tight text-[#2C1B10]">
                    {editorialPortrait.title}
                  </p>
                  <span className="font-mono-readout text-[9.5px] font-semibold uppercase tracking-[0.14em] text-[#8F5A34]">
                    02
                  </span>
                </div>
                <p className="mt-0.5 truncate text-[11px] text-[#2C1B10]/65">
                  {editorialPortrait.subtitle}
                </p>
              </figcaption>
            </div>
          </motion.figure>

          {/* 03 · TERTIARY: Compact Circular Medallion + Venue Highlights */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col gap-3.5 md:col-span-12 md:flex-row md:items-center lg:col-span-3 lg:flex-col lg:items-stretch"
          >
            <figure className="group mx-auto w-full max-w-[185px] shrink-0 text-center">
              <div className="mx-auto aspect-square w-full overflow-hidden rounded-full bg-[#FAF3E6] p-1.5 shadow-[0_14px_28px_-16px_rgba(74,46,27,0.26)] ring-1 ring-[#8F5A34]/25">
                <div className="relative h-full w-full overflow-hidden rounded-full bg-[#D8C4A3]">
                  <img
                    src={circularMedallion.image}
                    alt={`${circularMedallion.title} — ${circularMedallion.subtitle}`}
                    loading="lazy"
                    decoding="async"
                    style={{ objectPosition: circularMedallion.objectPosition ?? '50% 62%' }}
                    className="cafe-photo-grade h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-106"
                  />
                  <div className="pointer-events-none absolute inset-0 rounded-full shadow-[inset_0_0_0_1px_rgba(44,27,16,0.12)]" />
                </div>
              </div>
              <figcaption className="mt-2">
                <p className="font-mono-readout text-[9.5px] font-semibold uppercase tracking-[0.16em] text-[#8F5A34]">
                  03 · {circularMedallion.mood}
                </p>
                <p className="font-serif-accent mt-0.5 text-sm font-semibold text-[#2C1B10]">
                  {circularMedallion.title}
                </p>
              </figcaption>
            </figure>

            {/* Compact Architectural Venue Highlights (hidden on mobile) */}
            <div className="hidden flex-1 flex-col gap-2 md:flex">
              {VENUE_HIGHLIGHTS.map(({ icon: Icon, label, detail }) => (
                <div
                  key={label}
                  className="flex items-center gap-2.5 rounded-xl bg-[#FAF3E6]/90 px-3 py-2 ring-1 ring-[#8F5A34]/18"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#EFE2C6] text-[#4A2E1B]">
                    <Icon className="h-3.5 w-3.5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11.5px] font-bold leading-tight text-[#2C1B10]">{label}</p>
                    <p className="truncate text-[10.5px] text-[#2C1B10]/62">{detail}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* ===================== CATALOG 02: COMPACT SPLIT-STAGE ACCORDION LOOKBOOK ===================== */}
        <div className="mt-8 border-t border-[#8F5A34]/16 pt-7">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <p className="font-mono-readout text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8F5A34]">
              Courtyard Lookbook · 04–08
            </p>
            <p className="hidden text-[11px] text-[#2C1B10]/55 md:inline">
              Hover or click any panel to explore
            </p>
          </div>

          {/* Desktop & Laptop: Compact Split-Stage Accordion (100% uncropped vertical photo) */}
          <div className="mt-3.5 hidden h-[310px] gap-2.5 md:flex lg:h-[340px]">
            {lookbookSpots.map((spot, idx) => {
              const globalIdx = idx + 3;
              const isExpanded = activeAccordion === idx;
              return (
                <div
                  key={spot.id}
                  onMouseEnter={() => setActiveAccordion(idx)}
                  onClick={() => setActiveAccordion(idx)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveAccordion(idx);
                    }
                  }}
                  aria-label={`Explore ${spot.title}`}
                  className={`group relative flex cursor-pointer overflow-hidden rounded-[20px] bg-[#FAF3E6] p-2 shadow-[0_14px_28px_-18px_rgba(74,46,27,0.24)] ring-1 transition-[flex-grow,box-shadow,border-color] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isExpanded
                      ? 'flex-[4.2] ring-[#8F5A34]/35'
                      : 'flex-[0.75] opacity-90 ring-[#8F5A34]/16 hover:opacity-100'
                  }`}
                >
                  {isExpanded ? (
                    <div className="flex h-full w-full items-stretch gap-4 lg:gap-5">
                      {/* Left: Full original uncropped vertical photo over a soft ambient echo */}
                      <div className="relative flex h-full w-[48%] shrink-0 items-center justify-center overflow-hidden rounded-[14px] bg-[#2C1B10]">
                        <img
                          src={spot.image}
                          alt=""
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 h-full w-full scale-115 object-cover opacity-35 blur-2xl"
                        />
                        <img
                          src={spot.image}
                          alt={`${spot.title} — ${spot.subtitle}`}
                          loading="lazy"
                          decoding="async"
                          className="cafe-photo-grade relative z-10 h-full w-full object-contain"
                        />
                        <div className="pointer-events-none absolute inset-0 z-20 rounded-[14px] shadow-[inset_0_0_0_1px_rgba(250,243,230,0.14)]" />
                      </div>

                      {/* Right: Compact Editorial Story Column */}
                      <div className="flex min-w-0 flex-1 flex-col justify-center py-2 pr-2 lg:pr-3">
                        <span className="font-mono-readout inline-flex w-fit items-center gap-1.5 rounded-full bg-[#EFE2C6]/85 px-2.5 py-0.5 text-[9.5px] font-semibold uppercase tracking-[0.16em] text-[#8F5A34] ring-1 ring-[#8F5A34]/18">
                          <span>0{globalIdx + 1}</span>
                          <span>·</span>
                          <span>{spot.mood}</span>
                        </span>

                        <h3 className="font-serif-accent mt-3 text-xl font-semibold leading-[1.15] tracking-[-0.02em] text-[#2C1B10] lg:text-2xl">
                          {spot.title}
                        </h3>

                        <p className="mt-1.5 text-xs font-medium text-[#8F5A34]">
                          {spot.subtitle}
                        </p>

                        {spot.note && (
                          <p className="mt-3 text-xs leading-[1.65] text-[#2C1B10]/74">
                            {spot.note}
                          </p>
                        )}
                      </div>
                    </div>
                  ) : (
                    /* COLLAPSED VERTICAL SPINE */
                    <div className="relative h-full w-full overflow-hidden rounded-[14px] bg-[#D8C4A3]">
                      <img
                        src={spot.image}
                        alt={`${spot.title} — ${spot.subtitle}`}
                        loading="lazy"
                        decoding="async"
                        style={{ objectPosition: spot.objectPosition ?? '50% 60%' }}
                        className="cafe-photo-grade h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />
                      <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-between bg-gradient-to-b from-[#2C1B10]/45 via-[#2C1B10]/10 to-[#2C1B10]/65 py-3.5 text-[#FAF3E6]">
                        <span className="font-mono-readout text-[10px] font-semibold tracking-[0.16em]">
                          0{globalIdx + 1}
                        </span>
                        <span className="font-mono-readout text-[9.5px] font-semibold uppercase tracking-[0.18em] [writing-mode:vertical-rl]">
                          {spot.title}
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Mobile: Interactive 3D Fanned Polaroid Stack (04–08) */}
          <MobileCourtyardDeck spots={lookbookSpots} />
        </div>
      </div>
    </section>
  );
};

// Handcrafted guestbook postcard geometry for each of the 6 cards:
// gathered center offset (before scroll fan-out) -> subtle resting tilt in the 3x2 grid
const CARD_CHOREOGRAPHY = [
  { gatherX: 110, gatherY: 56, gatherRotate: -6.5, restRotate: -1.1 },
  { gatherX: 0, gatherY: 44, gatherRotate: 2.2, restRotate: 0.7 },
  { gatherX: -110, gatherY: 56, gatherRotate: 6.2, restRotate: -0.8 },
  { gatherX: 110, gatherY: -36, gatherRotate: 5.4, restRotate: 0.9 },
  { gatherX: 0, gatherY: -44, gatherRotate: -3.2, restRotate: -0.9 },
  { gatherX: -110, gatherY: -36, gatherRotate: -5.8, restRotate: 0.8 },
] as const;

const RatingPill: React.FC = () => {
  const pillRef = useRef<HTMLAnchorElement | null>(null);
  const inView = useInView(pillRef, { once: true, amount: 0.5 });
  const prefersReducedMotion = useReducedMotion();
  const [displayRating, setDisplayRating] = useState(prefersReducedMotion ? '4.7' : '0.0');
  const [pillHovered, setPillHovered] = useState(false);

  useEffect(() => {
    if (!inView) return;
    if (prefersReducedMotion) {
      setDisplayRating('4.7');
      return;
    }

    const target = 4.7;
    const duration = 900;
    const start = performance.now();
    let rafId = 0;

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setDisplayRating((target * eased).toFixed(1));
      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [inView, prefersReducedMotion]);

  return (
    <motion.a
      ref={pillRef}
      href={GOOGLE_REVIEWS_URL}
      target="_blank"
      rel="noopener noreferrer"
      onMouseEnter={() => setPillHovered(true)}
      onMouseLeave={() => setPillHovered(false)}
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      whileHover={{ y: -2 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      className="group inline-flex items-center gap-3 self-start rounded-full bg-[#FAF3E6]/90 px-4 py-2 ring-1 ring-[#8F5A34]/22 transition-colors hover:bg-[#FAF3E6] hover:shadow-md hover:shadow-[#4A2E1B]/12 sm:gap-4 sm:px-5 sm:py-3 md:self-auto"
    >
      <div className="flex items-center gap-1 text-[#8F5A34]">
        {[0, 1, 2, 3, 4].map((i) => (
          <motion.span
            key={i}
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.3, rotate: -25 }}
            animate={
              inView
                ? pillHovered && !prefersReducedMotion
                  ? { opacity: 1, scale: [1, 1.28, 1], rotate: 0 }
                  : { opacity: 1, scale: 1, rotate: 0 }
                : undefined
            }
            transition={{
              duration: pillHovered ? 0.36 : 0.42,
              delay: pillHovered ? i * 0.045 : 0.14 + i * 0.07,
              ease: [0.16, 1, 0.3, 1],
            }}
            className="inline-flex"
          >
            <Star className="h-4 w-4 fill-[#8F5A34]" />
          </motion.span>
        ))}
      </div>
      <div className="h-4 w-px bg-[#4A2E1B]/20" aria-hidden="true" />
      <span className="font-mono-readout inline-flex items-center gap-1.5 text-xs font-semibold tabular-nums text-[#2C1B10]">
        <span>{displayRating} / 5 on Google Maps</span>
        <ExternalLink className="h-3.5 w-3.5 text-[#4A2E1B] transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      </span>
    </motion.a>
  );
};

interface ReviewCardProps {
  review: ReviewItem;
  idx: number;
  fanProgress: MotionValue<number>;
  isDesktop: boolean;
  isHovered: boolean;
  isDimmed: boolean;
  onHoverStart: () => void;
  onHoverEnd: () => void;
}

const ReviewCard: React.FC<ReviewCardProps> = ({
  review,
  idx,
  fanProgress,
  isDesktop,
  isHovered,
  isDimmed,
  onHoverStart,
  onHoverEnd,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const cardRef = useRef<HTMLDivElement | null>(null);
  const cardInView = useInView(cardRef, { once: true, amount: 0.15 });
  const spec = CARD_CHOREOGRAPHY[idx % CARD_CHOREOGRAPHY.length];

  const enableFan = isDesktop && !prefersReducedMotion;
  const scrollX = useTransform(fanProgress, [0, 1], enableFan ? [spec.gatherX, 0] : [0, 0]);
  const scrollY = useTransform(fanProgress, [0, 1], enableFan ? [spec.gatherY, 0] : [0, 0]);
  const scrollRotate = useTransform(
    fanProgress,
    [0, 1],
    enableFan ? [spec.gatherRotate, spec.restRotate] : [0, 0],
  );
  const scrollScale = useTransform(fanProgress, [0, 1], enableFan ? [0.92, 1] : [1, 1]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    el.style.setProperty('--mx', `${e.clientX - rect.left}px`);
    el.style.setProperty('--my', `${e.clientY - rect.top}px`);
  };

  const visible = prefersReducedMotion || cardInView;

  return (
    <motion.div
      style={{
        x: scrollX,
        y: scrollY,
        rotate: scrollRotate,
        scale: scrollScale,
        zIndex: isHovered ? 20 : 1,
      }}
      className="relative will-change-transform"
    >
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={onHoverStart}
        onMouseLeave={onHoverEnd}
        initial={prefersReducedMotion ? false : { opacity: 0, y: 24 }}
        animate={
          visible
            ? {
                opacity: isDimmed ? 0.68 : 1,
                y: isHovered ? -6 : 0,
                rotate: isHovered && enableFan ? -spec.restRotate : 0,
                scale: isHovered ? 1.015 : isDimmed ? 0.985 : 1,
              }
            : { opacity: 0, y: 24 }
        }
        transition={{
          opacity: { duration: 0.4, delay: !isHovered && !isDimmed ? idx * 0.05 : 0, ease: 'easeOut' },
          y: { type: 'spring', stiffness: 300, damping: 24 },
          rotate: { type: 'spring', stiffness: 280, damping: 22 },
          scale: { type: 'spring', stiffness: 320, damping: 26 },
        }}
        style={
          {
            '--mx': '50%',
            '--my': '50%',
          } as React.CSSProperties
        }
        className={`group relative flex h-full flex-col justify-between overflow-hidden rounded-[24px] bg-[#FAF3E6]/92 p-6 ring-1 transition-[box-shadow,border-color,background-color] duration-300 ${
          isHovered
            ? 'bg-[#FCF8F0] shadow-[0_22px_42px_-18px_rgba(74,46,27,0.28)] ring-[#8F5A34]/40'
            : 'shadow-[0_8px_22px_-12px_rgba(74,46,27,0.16)] ring-[#8F5A34]/18'
        }`}
      >
        {/* Warm cursor-following radial spotlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background:
              'radial-gradient(280px circle at var(--mx) var(--my), rgba(143, 90, 52, 0.095), transparent 70%)',
          }}
        />

        {/* Delicate coffee-cup ring watermark that subtly rotates on hover */}
        <svg
          aria-hidden="true"
          viewBox="0 0 120 120"
          className="pointer-events-none absolute -bottom-8 -right-8 h-32 w-32 text-[#8F5A34]/[0.07] transition-all duration-700 ease-out group-hover:rotate-12 group-hover:scale-105 group-hover:text-[#8F5A34]/[0.13]"
          fill="none"
        >
          <circle
            cx="60"
            cy="60"
            r="44"
            stroke="currentColor"
            strokeWidth="3.2"
            strokeDasharray="190 18 44 12"
          />
          <circle
            cx="60"
            cy="60"
            r="39"
            stroke="currentColor"
            strokeWidth="1.2"
            strokeDasharray="90 30 60 22"
            opacity="0.7"
          />
        </svg>

        {/* Embossed editorial quote mark */}
        <span
          aria-hidden="true"
          className="font-serif-accent pointer-events-none absolute right-5 top-3 select-none text-6xl leading-none text-[#8F5A34]/[0.08] transition-all duration-500 group-hover:-translate-y-0.5 group-hover:text-[#8F5A34]/[0.16]"
        >
          &ldquo;
        </span>

        <blockquote className="relative z-10 flex h-full flex-col justify-between">
          <div>
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-0.5 text-[#8F5A34]">
                {Array.from({ length: review.stars }).map((_, s) => (
                  <motion.span
                    key={s}
                    animate={
                      isHovered && !prefersReducedMotion
                        ? { scale: [1, 1.28, 1], y: [0, -2, 0] }
                        : { scale: 1, y: 0 }
                    }
                    transition={{
                      duration: 0.34,
                      delay: isHovered ? s * 0.038 : 0,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                    className="inline-flex"
                  >
                    <Star className="h-3.5 w-3.5 fill-[#8F5A34]" />
                  </motion.span>
                ))}
              </div>
              <span className="font-mono-readout rounded-full bg-[#FAF6EE] px-2.5 py-0.5 text-[10px] uppercase tracking-[0.11em] text-[#4A2E1B]/80 ring-1 ring-[#4A2E1B]/10">
                {review.tag}
              </span>
            </div>

            <p className="mt-4 text-sm leading-[1.68] text-[#2C1B10]/88">
              &ldquo;{review.text}&rdquo;
            </p>
          </div>

          <footer className="mt-5 flex items-end justify-between gap-2 border-t border-[#4A2E1B]/10 pt-3.5 text-xs">
            <div className="min-w-0">
              <p className="truncate font-bold text-[#4A2E1B]">{review.name}</p>
              <p className="mt-0.5 text-[11px] text-[#2C1B10]/55">{review.role}</p>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <span className="font-mono-readout text-[10px] uppercase tracking-wider text-[#2C1B10]/45">
                {review.when}
              </span>
              <span className="font-mono-readout text-[10px] font-semibold text-[#8F5A34]/65">
                0{idx + 1}
              </span>
            </div>
          </footer>
        </blockquote>
      </motion.div>
    </motion.div>
  );
};

const MOBILE_REVIEW_PAIRS: [ReviewItem, ReviewItem][] = [
  [REVIEWS[0], REVIEWS[1]],
  [REVIEWS[2], REVIEWS[3]],
  [REVIEWS[4], REVIEWS[5]],
];

const MobileReviewsDeck: React.FC = () => {
  const deckRef = useRef<HTMLDivElement | null>(null);
  const inView = useInView(deckRef, { amount: 0.25 });
  const prefersReducedMotion = useReducedMotion();
  const [[page, direction], setPageState] = useState<[number, number]>([0, 1]);
  const [pausedUntil, setPausedUntil] = useState(0);

  const paginate = useCallback((dir: 1 | -1, isManual = false) => {
    setPageState(([prev]) => [
      (prev + dir + MOBILE_REVIEW_PAIRS.length) % MOBILE_REVIEW_PAIRS.length,
      dir,
    ]);
    if (isManual) {
      setPausedUntil(Date.now() + 8500);
    }
  }, []);

  const jumpTo = (targetIdx: number) => {
    setPageState(([prev]) => [targetIdx, targetIdx >= prev ? 1 : -1]);
    setPausedUntil(Date.now() + 8500);
  };

  // Gentle auto-cycle left-to-right while in view (pauses after manual swipe/tap)
  useEffect(() => {
    if (prefersReducedMotion || !inView) return;
    const timer = window.setInterval(() => {
      if (Date.now() < pausedUntil) return;
      paginate(1, false);
    }, 5400);
    return () => window.clearInterval(timer);
  }, [inView, pausedUntil, paginate, prefersReducedMotion]);

  const handleDragEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x < -42 || info.velocity.x < -260) {
      paginate(1, true);
    } else if (info.offset.x > 42 || info.velocity.x > 260) {
      paginate(-1, true);
    }
  };

  const pair = MOBILE_REVIEW_PAIRS[page];

  return (
    <div ref={deckRef} className="mt-3.5 sm:hidden">
      {/* Interactive swipeable 2-card postcard stage */}
      <motion.div
        drag="x"
        dragConstraints={{ left: 0, right: 0 }}
        dragElastic={0.22}
        onDragEnd={handleDragEnd}
        className="relative touch-pan-y select-none overflow-hidden py-1"
      >
        <AnimatePresence mode="wait" custom={direction} initial={false}>
          <motion.div key={page} className="flex flex-col gap-2.5">
            {pair.map((review, slotIdx) => {
              const globalIdx = page * 2 + slotIdx;
              const isSecond = slotIdx === 1;
              const tiltSign = isSecond ? -1 : 1;
              const enterX = prefersReducedMotion ? 0 : direction * (isSecond ? 118 : 88);
              const exitX = prefersReducedMotion ? 0 : -direction * (isSecond ? 118 : 88);
              const restRotate = prefersReducedMotion ? 0 : tiltSign * -0.45;

              return (
                <motion.article
                  key={review.id}
                  initial={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : {
                          x: enterX,
                          opacity: 0,
                          scale: 0.94,
                          rotate: direction * tiltSign * 3.2,
                        }
                  }
                  animate={{
                    x: 0,
                    opacity: 1,
                    scale: 1,
                    rotate: restRotate,
                  }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : {
                          x: exitX,
                          opacity: 0,
                          scale: 0.94,
                          rotate: -direction * tiltSign * 3.2,
                        }
                  }
                  transition={{
                    type: 'spring',
                    stiffness: 260,
                    damping: 24,
                    mass: 0.85,
                    delay: prefersReducedMotion ? 0 : isSecond ? 0.075 : 0,
                  }}
                  className="relative overflow-hidden rounded-[20px] bg-[#FAF3E6]/95 px-4 py-3.5 shadow-[0_10px_22px_-12px_rgba(74,46,27,0.2)] ring-1 ring-[#8F5A34]/20"
                >
                  {/* Subtle corner coffee ring */}
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 120 120"
                    className="pointer-events-none absolute -bottom-8 -right-8 h-24 w-24 text-[#8F5A34]/[0.08]"
                    fill="none"
                  >
                    <circle
                      cx="60"
                      cy="60"
                      r="44"
                      stroke="currentColor"
                      strokeWidth="3"
                      strokeDasharray="185 18 42 12"
                    />
                  </svg>

                  {/* Embossed quote mark */}
                  <span
                    aria-hidden="true"
                    className="font-serif-accent pointer-events-none absolute right-3.5 top-1 select-none text-4xl leading-none text-[#8F5A34]/[0.1]"
                  >
                    &ldquo;
                  </span>

                  <blockquote className="relative z-10">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-0.5 text-[#8F5A34]">
                        {Array.from({ length: review.stars }).map((_, s) => (
                          <Star key={s} className="h-3 w-3 fill-[#8F5A34]" />
                        ))}
                      </div>
                      <span className="font-mono-readout rounded-full bg-[#EFE2C6]/80 px-2 py-0.5 text-[9px] uppercase tracking-[0.1em] text-[#4A2E1B]/85 ring-1 ring-[#8F5A34]/15">
                        {review.tag}
                      </span>
                    </div>

                    <p className="mt-2 line-clamp-4 text-[12.5px] leading-[1.48] text-[#2C1B10]/88">
                      &ldquo;{review.text}&rdquo;
                    </p>

                    <footer className="mt-2.5 flex items-end justify-between gap-2 border-t border-[#4A2E1B]/10 pt-2 text-[11px]">
                      <div className="min-w-0">
                        <p className="truncate font-bold text-[#4A2E1B]">{review.name}</p>
                        <p className="truncate text-[10px] text-[#2C1B10]/55">
                          {review.role}
                        </p>
                      </div>
                      <div className="flex shrink-0 items-center gap-1.5">
                        <span className="font-mono-readout text-[9.5px] uppercase tracking-wider text-[#2C1B10]/45">
                          {review.when}
                        </span>
                        <span className="font-mono-readout text-[9.5px] font-semibold text-[#8F5A34]/75">
                          0{globalIdx + 1}
                        </span>
                      </div>
                    </footer>
                  </blockquote>
                </motion.article>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </motion.div>

      {/* Mobile Left / Right Controls + Pair Dots */}
      <div className="mt-2.5 flex items-center justify-between gap-3 px-1">
        <button
          type="button"
          onClick={() => paginate(-1, true)}
          aria-label="Previous reviews"
          className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#FAF3E6]/90 text-[#4A2E1B] shadow-xs ring-1 ring-[#8F5A34]/25 transition active:scale-95"
        >
          <ChevronLeft className="h-4 w-4" />
        </button>

        <div className="flex flex-col items-center gap-1">
          <div className="flex items-center gap-1.5">
            {MOBILE_REVIEW_PAIRS.map((_, idx) => {
              const isCurrent = idx === page;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => jumpTo(idx)}
                  aria-label={`Show reviews ${idx * 2 + 1} and ${idx * 2 + 2}`}
                  className="flex min-h-[24px] cursor-pointer items-center px-0.5"
                >
                  <span
                    className={`block h-1.5 rounded-full transition-all duration-300 ${
                      isCurrent ? 'w-7 bg-[#4A2E1B]' : 'w-2 bg-[#4A2E1B]/25'
                    }`}
                  />
                </button>
              );
            })}
          </div>
          <span className="font-mono-readout text-[9px] uppercase tracking-[0.16em] text-[#4A2E1B]/65">
            Swipe · 0{page * 2 + 1}–0{page * 2 + 2} of 0{REVIEWS.length}
          </span>
        </div>

        <button
          type="button"
          onClick={() => paginate(1, true)}
          aria-label="Next reviews"
          className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[#FAF3E6]/90 text-[#4A2E1B] shadow-xs ring-1 ring-[#8F5A34]/25 transition active:scale-95"
        >
          <ChevronRight className="h-4 w-4" />
        </button>
      </div>
    </div>
  );
};

export const ReviewsSection: React.FC = () => {
  const gridRef = useRef<HTMLDivElement | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true,
  );
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const onResize = () => setIsDesktop(window.innerWidth >= 1024);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Scroll-driven postcard fan-out: gathered when entering bottom of viewport,
  // cleanly fanned into the 3x2 grid by the time it reaches the upper third.
  const { scrollYProgress } = useScroll({
    target: gridRef,
    offset: ['start 95%', 'start 38%'],
  });
  const fanProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    mass: 0.45,
  });

  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="bg-theme-sand border-t border-[#8F5A34]/18 px-4 py-5 text-[#2C1B10] sm:px-10 sm:py-16 md:py-24"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-2.5 sm:gap-6 md:flex-row md:items-end">
          <div>
            <motion.p
              initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="font-mono-readout flex items-center gap-2 text-[10px] font-medium uppercase tracking-[0.16em] text-[#8F5A34] sm:text-[11px]"
            >
              <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#4A2E1B]" />
              Guest Notes · Google Reviews
            </motion.p>

            <motion.h2
              id="reviews-heading"
              initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.1 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="mt-1 text-[clamp(1.65rem,4.5vw,3.5rem)] font-bold leading-[1.06] tracking-[-0.03em] text-[#2C1B10] sm:mt-2.5"
            >
              Loved by the{' '}
              <em className="font-serif-accent font-medium italic text-[#8F5A34]">
                neighbourhood.
              </em>
            </motion.h2>
          </div>

          <RatingPill />
        </div>

        {/* Mobile: 2-Up Swipeable & Auto-Animating Postcard Deck */}
        <MobileReviewsDeck />

        {/* Tablet & Desktop: Scroll-Driven Guestbook Fan-Out Grid */}
        <div
          ref={gridRef}
          className="mt-10 hidden gap-5 sm:grid sm:grid-cols-2 lg:grid-cols-3"
        >
          {REVIEWS.map((review, idx) => (
            <ReviewCard
              key={review.id}
              review={review}
              idx={idx}
              fanProgress={fanProgress}
              isDesktop={isDesktop}
              isHovered={hoveredId === review.id}
              isDimmed={hoveredId !== null && hoveredId !== review.id}
              onHoverStart={() => setHoveredId(review.id)}
              onHoverEnd={() => setHoveredId((prev) => (prev === review.id ? null : prev))}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export const CourtyardAndReviews: React.FC = () => (
  <>
    <CourtyardSection />
    <ReviewsSection />
  </>
);
