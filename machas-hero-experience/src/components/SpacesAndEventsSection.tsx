import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Briefcase,
  Check,
  Clock,
  Laptop,
  MessageCircle,
  PartyPopper,
  Phone,
  Sparkles,
  Users,
} from 'lucide-react';
import { SITE_CONFIG, buildWhatsAppUrl } from '../data/siteConfig';

type SpaceId = 'party' | 'family' | 'corporate' | 'workspace';

interface SpaceMood {
  id: SpaceId;
  label: string;
  shortLabel: string;
  mobileLabel: string;
  icon: React.ComponentType<{ className?: string }>;
  badge: string;
  headline: string;
  description: string;
  image: string;
  imagePos: string;
  imageAlt: string;
  defaultGroup: string;
  defaultTime: string;
  perks: string[];
}

const SPACE_MOODS: SpaceMood[] = [
  {
    id: 'party',
    label: 'Party Venue',
    shortLabel: 'Party Venue',
    mobileLabel: 'Party',
    icon: PartyPopper,
    badge: '10–40 Guests · Evening Lights',
    headline: 'Birthdays & starlit courtyard celebrations.',
    description:
      'Bamboo pergolas, warm string lights, generous lounge seating, and fresh shareable platters for unforgettable evenings.',
    image: '/assets/open_sitting.png',
    imagePos: 'object-[50%_56%]',
    imageAlt: "Macha's bamboo courtyard lounge with glowing Macha's sign ready for evening parties",
    defaultGroup: '10–20',
    defaultTime: 'Evening',
    perks: ['Custom table setups', 'Shareable platters & mocktails', 'Open-air neon lounge'],
  },
  {
    id: 'family',
    label: 'Family Gatherings',
    shortLabel: 'Family',
    mobileLabel: 'Family',
    icon: Users,
    badge: '4–20 Guests · All-Day Dining',
    headline: 'Unhurried tables for every generation.',
    description:
      'Spacious marble tables, courtyard breeze, and a crowd-pleasing menu from filter kaapi and pastas to molten brownies.',
    image: '/assets/cafe/16-family.jpg',
    imagePos: 'object-center',
    imageAlt: "Macha's cozy indoor wooden cane dining booths set for relaxed family gatherings",
    defaultGroup: '4–8',
    defaultTime: 'Sunset',
    perks: ['Spacious marble tables', 'Veg & non-veg comfort plates', 'Easy roadside parking'],
  },
  {
    id: 'corporate',
    label: 'Corporate Events',
    shortLabel: 'Corporate',
    mobileLabel: 'Corporate',
    icon: Briefcase,
    badge: '8–35 Guests · Team Offsites',
    headline: 'Step out of the boardroom into fresh air.',
    description:
      'Reserve a dedicated courtyard or indoor block for startup catch-ups, client lunches, and team mixers with curated combos.',
    image: '/assets/cafe/4-corporate.jpg',
    imagePos: 'object-center',
    imageAlt: "Macha's open-air courtyard lounge with potted palms and high-top seating for corporate meetups",
    defaultGroup: '10–20',
    defaultTime: 'Daytime',
    perks: ['Reserved seating blocks', 'Curated group menus', 'Calm conversation acoustics'],
  },
  {
    id: 'workspace',
    label: 'Café Workspace',
    shortLabel: 'Workspace',
    mobileLabel: 'Work',
    icon: Laptop,
    badge: '11 AM – 5 PM · Work Friendly',
    headline: 'Your quiet desk with endless fresh brews.',
    description:
      'Settle into our air-conditioned indoor lounge or shaded bamboo corner with your laptop and stay unhurried.',
    image: '/assets/cafe/17.jpeg',
    imagePos: 'object-[50%_78%]',
    imageAlt: "Macha's quiet indoor lounge corner with warm pendant lighting and wooden table",
    defaultGroup: '1–2',
    defaultTime: 'Daytime',
    perks: ['AC indoor & shaded tables', 'Fresh kaapi & cold brews', 'Zero rush all day'],
  },
];

const GROUP_SIZES = [
  { id: '1–2', short: '1–2', label: '1–2 Guests' },
  { id: '4–8', short: '4–8', label: '4–8 Guests' },
  { id: '10–20', short: '10–20', label: '10–20 Guests' },
  { id: '25+', short: '25+', label: '25+ Courtyard' },
] as const;

const TIME_SLOTS = [
  { id: 'Daytime', label: 'Daytime', sub: '11–4 PM' },
  { id: 'Sunset', label: 'Sunset', sub: '4–7 PM' },
  { id: 'Evening', label: 'Evening', sub: '7–11 PM' },
] as const;

export const SpacesAndEventsSection: React.FC = () => {
  const [activeId, setActiveId] = useState<SpaceId>('party');
  const [groupSize, setGroupSize] = useState<string>(SPACE_MOODS[0].defaultGroup);
  const [timeSlot, setTimeSlot] = useState<string>(SPACE_MOODS[0].defaultTime);

  const activeMood = SPACE_MOODS.find((m) => m.id === activeId) ?? SPACE_MOODS[0];
  const activeTimeObj = TIME_SLOTS.find((t) => t.id === timeSlot) ?? TIME_SLOTS[2];
  const activeGroupObj = GROUP_SIZES.find((g) => g.id === groupSize) ?? GROUP_SIZES[2];

  const handleSelectMood = (mood: SpaceMood) => {
    setActiveId(mood.id);
    setGroupSize(mood.defaultGroup);
    setTimeSlot(mood.defaultTime);
  };

  const whatsappBookingUrl = buildWhatsAppUrl(
    `Hi Macha's Coffee & Kitchen! I'd like to enquire about booking your space:\n• Occasion: ${activeMood.label}\n• Group Size: ${activeGroupObj.label}\n• Preferred Time: ${activeTimeObj.label} (${activeTimeObj.sub})\nPlease let me know availability and options.`,
  );

  return (
    <section
      id="spaces"
      aria-labelledby="spaces-heading"
      className="relative flex min-h-[100svh] items-center overflow-hidden border-t border-[#8F5A34]/15 bg-[#F6ECDA] py-5 text-[#2C1B10] sm:py-10 lg:py-14"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-10">
        {/* Compact Header + Inline 4-Mood Tabs */}
        <div className="flex flex-col gap-2.5 sm:gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <div className="hidden items-center gap-1.5 rounded-full bg-[#FAF6EE] px-3 py-1 text-[10px] font-semibold tracking-wider text-[#4A2E1B] ring-1 ring-[#8F5A34]/20 sm:inline-flex">
              <Sparkles className="h-3 w-3 text-[#8F5A34]" />
              <span className="font-mono-readout uppercase tracking-[0.14em]">
                One Space · Four Moods
              </span>
            </div>

            <h2
              id="spaces-heading"
              className="text-[1.45rem] font-bold leading-[1.06] tracking-[-0.03em] text-[#2C1B10] sm:mt-2.5 sm:text-[clamp(1.75rem,3.4vw,2.75rem)]"
            >
              Host, gather, or{' '}
              <em className="font-serif-accent font-medium italic text-[#8F5A34]">work here.</em>
            </h2>
          </div>

          {/* 4 Mood Tabs: Single 4-col row on mobile (fits 1 screen!), pill row on desktop */}
          <div
            role="tablist"
            aria-label="Spaces and occasions at Macha's"
            className="grid grid-cols-4 gap-1.5 sm:flex sm:flex-wrap sm:gap-2"
          >
            {SPACE_MOODS.map((mood) => {
              const Icon = mood.icon;
              const isSelected = mood.id === activeId;
              return (
                <button
                  key={mood.id}
                  role="tab"
                  type="button"
                  aria-selected={isSelected}
                  onClick={() => handleSelectMood(mood)}
                  className={`inline-flex min-h-[34px] cursor-pointer items-center justify-center gap-1 rounded-full px-2 py-1.5 text-[11px] font-bold tracking-[0.04em] transition active:scale-95 sm:min-h-[40px] sm:gap-1.5 sm:px-4 sm:py-2 sm:tracking-[0.06em] ${
                    isSelected
                      ? 'bg-[#4A2E1B] text-[#FAF3E6] shadow-sm shadow-[#4A2E1B]/20'
                      : 'border border-[#4A2E1B]/20 bg-[#FAF6EE]/90 text-[#2C1B10]/80 hover:border-[#4A2E1B]/45 hover:bg-[#FAF6EE]'
                  }`}
                >
                  <Icon
                    className={`hidden h-3.5 w-3.5 shrink-0 sm:inline ${
                      isSelected ? 'text-[#DEC69E]' : 'text-[#8F5A34]'
                    }`}
                  />
                  <span className="truncate sm:hidden">{mood.mobileLabel}</span>
                  <span className="hidden truncate sm:inline">{mood.shortLabel}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Main Split Stage: Fits 100% on one screen on BOTH mobile and desktop */}
        <div className="mt-3 grid grid-cols-1 gap-3 sm:mt-6 sm:gap-5 lg:mt-7 lg:grid-cols-12 lg:items-stretch lg:gap-7">
          {/* LEFT: Compact Photo Banner on Mobile / Full Editorial Card on Desktop */}
          <div className="flex flex-col overflow-hidden rounded-[20px] bg-[#FAF6EE] shadow-[0_16px_36px_-18px_rgba(74,46,27,0.22)] ring-1 ring-[#8F5A34]/20 sm:rounded-[26px] lg:col-span-7">
            <div className="relative h-[148px] w-full overflow-hidden bg-[#2C1B10] sm:h-[260px] lg:h-[340px] xl:h-[370px]">
              <AnimatePresence mode="wait">
                <motion.img
                  key={activeMood.id}
                  src={activeMood.image}
                  alt={activeMood.imageAlt}
                  initial={{ opacity: 0, scale: 1.03 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.99 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  className={`h-full w-full object-cover ${activeMood.imagePos}`}
                />
              </AnimatePresence>

              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/80 via-black/35 to-transparent sm:h-16 sm:from-black/50 sm:via-transparent" />
              <span className="font-mono-readout absolute left-3 top-2.5 rounded-full bg-black/55 px-2.5 py-0.5 text-[9px] font-semibold uppercase tracking-[0.12em] text-[#FAF3E6] ring-1 ring-white/15 backdrop-blur-md sm:left-3.5 sm:top-3.5 sm:px-3 sm:py-1 sm:text-[9.5px]">
                {activeMood.badge}
              </span>

              {/* Mobile-only compact title overlay inside photo (keeps mobile card ultra-short!) */}
              <div className="absolute inset-x-3 bottom-2.5 sm:hidden">
                <h3 className="font-serif-accent text-base font-semibold leading-tight text-[#FAF3E6] drop-shadow-sm">
                  {activeMood.headline}
                </h3>
              </div>
            </div>

            {/* Desktop/Tablet copy + perk chips (compact 1-row perk strip on mobile) */}
            <div className="px-3 py-2.5 sm:flex sm:flex-1 sm:flex-col sm:justify-between sm:p-6 lg:p-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeMood.id}
                  initial={{ opacity: 0, y: 5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -5 }}
                  transition={{ duration: 0.2 }}
                >
                  <h3 className="font-serif-accent hidden text-xl font-semibold leading-snug text-[#2C1B10] sm:block sm:text-2xl lg:text-[1.7rem]">
                    {activeMood.headline}
                  </h3>
                  <p className="hidden text-xs leading-relaxed text-[#2C1B10]/76 sm:mt-2 sm:block sm:text-[13.5px] lg:text-sm">
                    {activeMood.description}
                  </p>

                  <div className="flex flex-wrap gap-1 sm:mt-4 sm:gap-2">
                    {activeMood.perks.map((perk) => (
                      <span
                        key={perk}
                        className="inline-flex items-center gap-1 rounded-full bg-[#4A2E1B]/[0.07] px-2 py-0.5 text-[10px] font-medium text-[#2C1B10]/85 sm:gap-1.5 sm:px-3 sm:py-1.5 sm:text-xs"
                      >
                        <Check className="h-2.5 w-2.5 shrink-0 text-[#8F5A34] sm:h-3.5 sm:w-3.5" />
                        {perk}
                      </span>
                    ))}
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* RIGHT: Ultra-Compact on Mobile / Spacious Quick Space Planner on Desktop */}
          <div className="flex flex-col justify-between rounded-[20px] bg-[#2F1D11] p-3.5 text-[#FAF3E6] shadow-[0_18px_40px_-18px_rgba(44,27,16,0.4)] ring-1 ring-[#DEC69E]/25 sm:rounded-[26px] sm:p-6 lg:col-span-5 lg:p-7">
            <div>
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-serif-accent text-base font-semibold leading-tight text-[#FAF3E6] sm:text-2xl lg:text-[1.65rem]">
                  Plan your {activeMood.label.toLowerCase()}
                </h3>
                <span className="font-mono-readout shrink-0 rounded-full bg-[#FAF3E6]/10 px-2.5 py-0.5 text-[9px] uppercase tracking-[0.12em] text-[#DEC69E] sm:py-1 sm:text-[10px]">
                  {activeMood.mobileLabel}
                </span>
              </div>

              <p className="hidden text-xs leading-relaxed text-[#FAF3E6]/68 sm:mt-2 sm:block">
                Pick your group size and slot below — we&apos;ll pre-fill your WhatsApp enquiry
                ready to send.
              </p>

              {/* Group Size: single 4-col row on mobile, 2x2 on desktop */}
              <div className="mt-2.5 sm:mt-5 lg:mt-6">
                <p className="font-mono-readout flex items-center gap-1 text-[9px] font-semibold uppercase tracking-[0.14em] text-[#DEC69E]/90 sm:text-[10px]">
                  <Users className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                  Group Size
                </p>
                <div className="mt-1.5 grid grid-cols-4 gap-1.5 sm:mt-2.5 sm:grid-cols-2 sm:gap-2.5">
                  {GROUP_SIZES.map((size) => {
                    const selected = groupSize === size.id;
                    return (
                      <button
                        key={size.id}
                        type="button"
                        onClick={() => setGroupSize(size.id)}
                        className={`min-h-[32px] cursor-pointer rounded-lg px-2 py-1 text-[11px] font-semibold transition active:scale-95 sm:min-h-[44px] sm:rounded-xl sm:px-3 sm:py-2 sm:text-xs lg:min-h-[48px] ${
                          selected
                            ? 'bg-[#DEC69E] text-[#2C1B10] shadow-sm'
                            : 'bg-[#FAF3E6]/[0.08] text-[#FAF3E6]/82 ring-1 ring-[#DEC69E]/18 hover:bg-[#FAF3E6]/14'
                        }`}
                      >
                        <span className="sm:hidden">{size.short}</span>
                        <span className="hidden sm:inline">{size.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Preferred Time: single 3-column row */}
              <div className="mt-2.5 sm:mt-5 lg:mt-6">
                <p className="font-mono-readout flex items-center gap-1 text-[9px] font-semibold uppercase tracking-[0.14em] text-[#DEC69E]/90 sm:text-[10px]">
                  <Clock className="h-3 w-3 sm:h-3.5 sm:w-3.5" />
                  Preferred Time
                </p>
                <div className="mt-1.5 grid grid-cols-3 gap-1.5 sm:mt-2.5 sm:gap-2.5">
                  {TIME_SLOTS.map((slot) => {
                    const selected = timeSlot === slot.id;
                    return (
                      <button
                        key={slot.id}
                        type="button"
                        onClick={() => setTimeSlot(slot.id)}
                        className={`flex min-h-[38px] cursor-pointer flex-col items-center justify-center rounded-lg px-1.5 py-1 text-center transition active:scale-95 sm:min-h-[52px] sm:rounded-xl sm:px-2.5 sm:py-2 lg:min-h-[58px] ${
                          selected
                            ? 'bg-[#DEC69E] text-[#2C1B10] shadow-sm'
                            : 'bg-[#FAF3E6]/[0.08] text-[#FAF3E6]/85 ring-1 ring-[#DEC69E]/18 hover:bg-[#FAF3E6]/14'
                        }`}
                      >
                        <span className="text-[10.5px] font-bold leading-tight sm:text-xs">
                          {slot.label}
                        </span>
                        <span
                          className={`mt-0.5 text-[9px] leading-none sm:mt-1 sm:text-[10px] ${
                            selected ? 'text-[#2C1B10]/75' : 'text-[#FAF3E6]/55'
                          }`}
                        >
                          {slot.sub}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Single-row Booking CTAs */}
            <div className="mt-3 flex items-center gap-2 border-t border-[#DEC69E]/16 pt-3 sm:mt-6 sm:gap-2.5 sm:pt-5">
              <a
                href={whatsappBookingUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[40px] flex-1 items-center justify-center gap-1.5 rounded-full bg-[#DEC69E] px-3.5 py-2 text-[10.5px] font-extrabold tracking-[0.09em] text-[#2C1B10] shadow-md transition hover:bg-[#FAF3E6] active:scale-[0.98] sm:min-h-[48px] sm:px-5 sm:text-xs"
              >
                <MessageCircle className="h-3.5 w-3.5 shrink-0 sm:h-4 sm:w-4" />
                BOOK ON WHATSAPP
              </a>

              <a
                href={SITE_CONFIG.phoneHref}
                aria-label={`Call ${SITE_CONFIG.phoneDisplay}`}
                className="inline-flex min-h-[40px] shrink-0 items-center justify-center gap-1.5 rounded-full border border-[#DEC69E]/28 px-3.5 py-2 text-[10.5px] font-bold tracking-[0.09em] text-[#FAF3E6] transition hover:border-[#DEC69E] hover:bg-[#FAF3E6]/10 active:scale-95 sm:min-h-[48px] sm:px-5 sm:text-xs"
              >
                <Phone className="h-3.5 w-3.5 text-[#DEC69E] sm:h-4 sm:w-4" />
                CALL
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
