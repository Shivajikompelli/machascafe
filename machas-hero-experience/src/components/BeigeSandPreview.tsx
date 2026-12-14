import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowLeft, Star, MapPin, Send, ChevronRight } from 'lucide-react';

const PALETTES = {
  beigeSand: {
    name: 'Beige & Sand',
    subtitle: 'Warm beige · Sandstone · Coffee brown · Soft cream cards',
    ground: '#EAE0D0',
    sandstone: '#C9B393',
    sandstoneDeep: '#B39772',
    coffee: '#4A2E1B',
    coffeeDark: '#2C1B10',
    creamCard: '#FAF6EE',
    caramel: '#8F5A34',
    heroBg: 'radial-gradient(ellipse 75% 70% at 50% 45%, #D8BA92 0%, #9E744B 100%)',
    ribbonTop: '#4A2E1B',
    ribbonBottom: '#B39772',
    footerBg: '#3B2415',
    wordmarkBg: '#EAE0D0',
    swatches: [
      { label: 'Warm Beige', hex: '#EAE0D0' },
      { label: 'Sandstone', hex: '#C9B393' },
      { label: 'Coffee Brown', hex: '#4A2E1B' },
      { label: 'Soft Cream', hex: '#FAF6EE' },
      { label: 'Caramel', hex: '#8F5A34' },
    ],
  },
  forestCurrent: {
    name: 'Current Forest Green',
    subtitle: 'Cotton cream · Forest green · Warm terracotta · Espresso ink',
    ground: '#F4EFE6',
    sandstone: '#DFD7C8',
    sandstoneDeep: '#B65336',
    coffee: '#1F3B28',
    coffeeDark: '#181512',
    creamCard: '#FAF6F0',
    caramel: '#B65336',
    heroBg: 'radial-gradient(ellipse 75% 70% at 50% 45%, #F2A94B 0%, #C76F1B 100%)',
    ribbonTop: '#1F3B28',
    ribbonBottom: '#B65336',
    footerBg: '#1F3B28',
    wordmarkBg: '#F4EFE6',
    swatches: [
      { label: 'Cream Linen', hex: '#F4EFE6' },
      { label: 'Forest Green', hex: '#1F3B28' },
      { label: 'Terracotta', hex: '#B65336' },
      { label: 'Soft Cream', hex: '#FAF6F0' },
      { label: 'Espresso Ink', hex: '#181512' },
    ],
  },
} as const;

export const BeigeSandPreview: React.FC = () => {
  const [mode, setMode] = useState<'beigeSand' | 'forestCurrent'>('beigeSand');
  const t = PALETTES[mode];

  return (
    <div
      className="min-h-screen w-full transition-colors duration-500"
      style={{ backgroundColor: t.ground, color: t.coffeeDark }}
    >
      {/* ===================== STICKY THEME SWITCHER BAR ===================== */}
      <div
        className="sticky top-0 z-50 border-b backdrop-blur-md"
        style={{
          backgroundColor: `${t.creamCard}eb`,
          borderColor: `${t.coffee}1f`,
        }}
      >
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-5 py-3 sm:px-10">
          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-bold transition hover:opacity-80"
              style={{ borderColor: `${t.coffee}33`, color: t.coffee }}
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              Back to Live Site
            </Link>
            <div className="hidden sm:block">
              <p className="font-mono-readout text-[10px] font-bold uppercase tracking-[0.16em]" style={{ color: t.coffee }}>
                Theme Preview · {t.name}
              </p>
              <p className="text-[11px] opacity-65">{t.subtitle}</p>
            </div>
          </div>

          {/* Toggle between Beige & Sand vs Current Forest Green */}
          <div
            className="inline-flex rounded-full p-1"
            style={{ backgroundColor: t.ground }}
          >
            <button
              type="button"
              onClick={() => setMode('beigeSand')}
              className="cursor-pointer rounded-full px-4 py-1.5 text-xs font-bold transition"
              style={
                mode === 'beigeSand'
                  ? { backgroundColor: '#4A2E1B', color: '#FAF6EE' }
                  : { color: '#4A2E1B' }
              }
            >
              Beige &amp; Sand
            </button>
            <button
              type="button"
              onClick={() => setMode('forestCurrent')}
              className="cursor-pointer rounded-full px-4 py-1.5 text-xs font-bold transition"
              style={
                mode === 'forestCurrent'
                  ? { backgroundColor: '#1F3B28', color: '#FAF6F0' }
                  : { color: '#1F3B28' }
              }
            >
              Current Green
            </button>
          </div>
        </div>
      </div>

      {/* ===================== 1. PALETTE SWATCH BOARD ===================== */}
      <section className="mx-auto max-w-7xl px-5 py-10 sm:px-10">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
          {t.swatches.map((s) => (
            <div
              key={s.label}
              className="overflow-hidden rounded-2xl p-2 shadow-sm ring-1"
              style={{
                backgroundColor: t.creamCard,
                borderColor: `${t.coffee}1a`,
              }}
            >
              <div
                className="h-16 w-full rounded-xl ring-1 ring-black/5"
                style={{ backgroundColor: s.hex }}
              />
              <div className="flex items-baseline justify-between px-1 pt-2">
                <span className="text-xs font-bold">{s.label}</span>
                <span className="font-mono-readout text-[10px] opacity-60">{s.hex}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* ===================== 2. HERO PREVIEW ===================== */}
      <section className="mx-auto max-w-7xl px-5 pb-12 sm:px-10">
        <p className="font-mono-readout mb-3 text-[10px] font-semibold uppercase tracking-[0.18em]" style={{ color: t.coffee }}>
          01 · Hero Stage Preview
        </p>
        <div className="overflow-hidden rounded-[28px] shadow-xl ring-1 ring-black/10">
          <div
            className="relative flex flex-col justify-between overflow-hidden px-6 pb-0 pt-6 sm:px-10"
            style={{ background: t.heroBg }}
          >
            <div className="flex items-center justify-between">
              <div className="flex h-11 w-11 items-center justify-center rounded-full p-1.5 shadow-sm" style={{ backgroundColor: t.creamCard }}>
                <img src="/assets/logo.png" alt="Macha's" className="h-full w-full object-contain" />
              </div>
              <div className="hidden items-center gap-6 text-[11px] font-semibold tracking-[0.14em] text-white/90 md:flex">
                <span>HOME</span>
                <span>SIGNATURES</span>
                <span>MENU</span>
                <span>ABOUT</span>
                <span>REVIEWS</span>
              </div>
              <span
                className="rounded-full px-5 py-2 text-[11px] font-bold tracking-[0.12em] shadow-sm"
                style={{ backgroundColor: t.creamCard, color: t.coffee }}
              >
                VISIT US
              </span>
            </div>

            <div className="relative mt-6 flex h-[280px] items-end justify-center sm:h-[330px]">
              <h2 className="font-display pointer-events-none absolute top-[18%] select-none text-[18vw] leading-none text-white/90 sm:text-[11rem]">
                COFFEE
              </h2>
              <img
                src="/assets/cup.png"
                alt="Macha's Signature Coffee"
                className="relative z-20 h-[250px] w-[250px] object-contain sm:h-[300px] sm:w-[300px]"
              />
            </div>

            <div className="-mx-6 -mt-8 sm:-mx-10">
              <svg viewBox="0 0 1440 80" preserveAspectRatio="none" className="block h-10 w-full sm:h-14">
                <path d="M0,80 Q720,0 1440,80 L1440,80 L0,80 Z" fill={t.creamCard} />
              </svg>
            </div>
          </div>

          <div
            className="grid grid-cols-1 items-center gap-4 px-6 py-5 sm:grid-cols-3 sm:px-10"
            style={{ backgroundColor: t.creamCard }}
          >
            <div>
              <p className="text-xs font-extrabold uppercase tracking-wider" style={{ color: t.coffee }}>
                Macha&apos;s Signature Coffee
              </p>
              <p className="mt-1 text-[11px] leading-relaxed opacity-75">
                Freshly brewed at Saroornagar for warm, unhurried courtyard evenings.
              </p>
            </div>
            <div className="flex justify-center">
              <span
                className="rounded-full px-7 py-2.5 text-xs font-extrabold tracking-[0.12em] text-white"
                style={{ backgroundColor: t.coffee }}
              >
                VISIT US
              </span>
            </div>
            <div className="hidden justify-end gap-6 text-xs font-bold sm:flex" style={{ color: t.coffee }}>
              <span>4.7★ Google</span>
              <span>200+ Brews</span>
              <span>100% Fresh</span>
            </div>
          </div>
        </div>
      </section>

      {/* ===================== 3. ABOUT + SIGNATURE RIBBONS + MENU BOOK PREVIEW ===================== */}
      <section className="mx-auto grid max-w-7xl grid-cols-1 gap-8 px-5 pb-12 sm:px-10 lg:grid-cols-12">
        {/* Left: Soft Cream Menu Book Spread Preview */}
        <div className="lg:col-span-7">
          <p className="font-mono-readout mb-3 text-[10px] font-semibold uppercase tracking-[0.18em]" style={{ color: t.coffee }}>
            02 · Interactive Menu Book Preview (Soft Cream Cards &amp; Coffee Brown Binding)
          </p>
          <div className="rounded-2xl p-2 shadow-xl" style={{ backgroundColor: t.coffee }}>
            <div
              className="grid grid-cols-1 divide-y rounded-xl sm:grid-cols-2 sm:divide-x sm:divide-y-0"
              style={{
                backgroundColor: t.creamCard,
                borderColor: `${t.coffee}22`,
              }}
            >
              <div className="p-5">
                <p className="font-mono-readout text-[9px] font-bold uppercase tracking-[0.18em]" style={{ color: t.caramel }}>
                  Vegetarian · p. 02
                </p>
                <h3 className="font-serif-accent mt-0.5 text-xl font-semibold">
                  Veg Soups &amp; Starters
                </h3>
                <ul className="mt-3 space-y-2 text-xs font-semibold">
                  {['Smoky Grilled Paneer', 'Honey Chilli Lotus Stem', 'Paneer Velluli Karam', 'Butter Garlic Mushroom', 'Cheesy Garlic Bread'].map((item) => (
                    <li
                      key={item}
                      className="flex items-center justify-between border-b pb-1.5"
                      style={{ borderColor: `${t.coffee}14` }}
                    >
                      <span>{item}</span>
                      {item === 'Smoky Grilled Paneer' && (
                        <span className="font-serif-accent text-[11px] italic" style={{ color: t.caramel }}>
                          House Favorite
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="p-5">
                <p className="font-mono-readout text-[9px] font-bold uppercase tracking-[0.18em]" style={{ color: t.caramel }}>
                  Non-Vegetarian · p. 03
                </p>
                <h3 className="font-serif-accent mt-0.5 text-xl font-semibold">
                  Non-Veg Starters
                </h3>
                <ul className="mt-3 space-y-2 text-xs font-semibold">
                  {['Chitty Royyala Vepudu', 'Mutton Ghee Roast', 'Chicken Velluli Karam', 'Thai Basil Chilli Chicken', 'Pepper Prawns Fry'].map((item) => (
                    <li
                      key={item}
                      className="flex items-center justify-between border-b pb-1.5"
                      style={{ borderColor: `${t.coffee}14` }}
                    >
                      <span>{item}</span>
                      {item === 'Mutton Ghee Roast' && (
                        <span className="font-serif-accent text-[11px] italic" style={{ color: t.caramel }}>
                          Chef Pick
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Signature Diagonal Ribbons + Review Card Preview */}
        <div className="flex flex-col gap-6 lg:col-span-5">
          <div>
            <p className="font-mono-readout mb-3 text-[10px] font-semibold uppercase tracking-[0.18em]" style={{ color: t.coffee }}>
              03 · Signature Dishes Ribbon Colors
            </p>
            <div
              className="relative h-[195px] overflow-hidden rounded-2xl p-5 ring-1 ring-black/8"
              style={{ backgroundColor: t.creamCard }}
            >
              <span className="font-display text-2xl uppercase tracking-wide" style={{ color: t.coffee }}>
                SIGNATURE DISHES
              </span>
              <div
                className="absolute right-[-14%] top-[24%] flex w-[76%] -rotate-[16deg] items-center gap-3 rounded-l-full py-2 pl-2 pr-6 text-[#FAF6EE] shadow-md"
                style={{ backgroundColor: t.ribbonTop }}
              >
                <img src="/assets/dishes/ravioli.jpg" alt="" className="h-11 w-11 rounded-full object-cover" />
                <div className="text-[11px]">
                  <p className="font-bold">01. European Ravioli</p>
                  <p className="opacity-75">Coffee Brown Ribbon</p>
                </div>
              </div>
              <div
                className="absolute bottom-[10%] left-[-14%] flex w-[76%] -rotate-[16deg] flex-row-reverse items-center gap-3 rounded-r-full py-2 pl-6 pr-2 text-[#FAF6EE] shadow-md"
                style={{ backgroundColor: t.ribbonBottom }}
              >
                <img src="/assets/dishes/ballotine.jpg" alt="" className="h-11 w-11 rounded-full object-cover" />
                <div className="text-right text-[11px]">
                  <p className="font-bold">02. French Ballotine</p>
                  <p className="opacity-85">Sandstone Ribbon</p>
                </div>
              </div>
            </div>
          </div>

          {/* Soft Cream Review Card */}
          <div
            className="rounded-2xl p-5 shadow-sm ring-1 ring-black/8"
            style={{ backgroundColor: t.creamCard }}
          >
            <div className="flex items-center justify-between">
              <div className="flex gap-0.5" style={{ color: t.caramel }}>
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} className="h-3.5 w-3.5 fill-current" />
                ))}
              </div>
              <span className="font-mono-readout text-[10px] uppercase tracking-wider opacity-65">
                Google Review · 5/5
              </span>
            </div>
            <p className="mt-3 text-xs leading-relaxed opacity-85">
              &ldquo;Macha&apos;s Coffee and Kitchen offers a consistently excellent dining experience
              that balances quality and comfort. Rich, well-brewed coffee and hearty dishes.&rdquo;
            </p>
            <p className="mt-3 text-xs font-bold" style={{ color: t.coffee }}>
              Shyam Slv <span className="font-normal opacity-60">· Local Guide</span>
            </p>
          </div>
        </div>
      </section>

      {/* ===================== 4. COFFEE BROWN FOOTER + BEIGE CLOSING WORDMARK ===================== */}
      <section className="mx-auto max-w-7xl px-5 pb-16 sm:px-10">
        <p className="font-mono-readout mb-3 text-[10px] font-semibold uppercase tracking-[0.18em]" style={{ color: t.coffee }}>
          04 · Footer &amp; Closing Wordmark Preview
        </p>
        <div className="overflow-hidden rounded-[28px] shadow-xl">
          <div
            className="grid grid-cols-1 items-center gap-6 px-6 py-10 text-[#FAF6EE] sm:px-10 md:grid-cols-2"
            style={{ backgroundColor: t.footerBg }}
          >
            <div>
              <h3 className="text-3xl font-bold leading-tight">
                Pull up a chair in our{' '}
                <em className="font-serif-accent font-normal italic" style={{ color: t.sandstone }}>
                  courtyard.
                </em>
              </h3>
              <p className="mt-2.5 flex items-center gap-2 text-xs opacity-80">
                <MapPin className="h-3.5 w-3.5" style={{ color: t.sandstone }} />
                Beside Star Zudio, Sagar Ring Road · 10 AM – 10:30 PM
              </p>
            </div>
            <div
              className="flex items-center justify-between rounded-2xl p-4"
              style={{ backgroundColor: t.creamCard, color: t.coffeeDark }}
            >
              <div>
                <p className="font-serif-accent text-lg font-semibold">Send an Enquiry</p>
                <p className="text-xs opacity-65">Warm soft cream card on coffee brown footer</p>
              </div>
              <span
                className="inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-[11px] font-bold text-[#FAF6EE]"
                style={{ backgroundColor: t.coffee }}
              >
                <Send className="h-3.5 w-3.5" />
                SEND
                <ChevronRight className="h-3.5 w-3.5" />
              </span>
            </div>
          </div>

          <div
            className="px-6 py-5 text-center"
            style={{ backgroundColor: t.wordmarkBg }}
          >
            <span
              className="font-display block text-[15vw] uppercase leading-[0.82] tracking-[-0.02em] sm:text-[9rem]"
              style={{ color: t.coffee }}
            >
              MACHA&apos;S
            </span>
          </div>
        </div>
      </section>
    </div>
  );
};
