import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, useInView } from 'framer-motion';

const EASE_POSTER = [0.16, 1, 0.3, 1] as const;

interface DishCardData {
  num: string;
  name: string;
  desc: string;
  image: string;
  fit?: 'contain' | 'cover';
}

interface SignatureCombo {
  id: string;
  label: string;
  topColor: string;
  topPlateBg: string;
  topAccent: string;
  bottomColor: string;
  bottomPlateBg: string;
  bottomAccent: string;
  topDish: DishCardData;
  bottomDish: DishCardData;
  leftDrink: DishCardData;
  rightDrink: DishCardData;
}

const SIGNATURE_SETS: SignatureCombo[] = [
  {
    id: 'european-craft',
    label: 'Signature Dishes 01 · European Craft',
    topColor: '#4A2E1B',
    topPlateBg: '#362012',
    topAccent: '#E7D5BC',
    bottomColor: '#B39772',
    bottomPlateBg: '#8E7351',
    bottomAccent: '#FAF6EE',
    topDish: {
      num: '01.',
      name: 'Alfredo Pasta',
      desc: 'Creamy parmesan penne, olives & toasted garlic bread',
      image: '/assets/dishes/signatures/1_alfredo_pasta.png',
      fit: 'contain',
    },
    bottomDish: {
      num: '02.',
      name: 'Banglo Chicken Pockets',
      desc: 'Flaky golden pastry stuffed with spiced shredded chicken & dip',
      image: '/assets/dishes/signatures/2_banglo_chicken_pockets.jpg',
      fit: 'cover',
    },
    leftDrink: {
      num: '01.',
      name: 'Watermelon Lychee Fizz',
      desc: 'Pressed watermelon, floral lychee, mint & lime',
      image: '/assets/dishes/mocktails/Watermelon_Lychee_Fizz.png',
    },
    rightDrink: {
      num: '02.',
      name: 'Lychee Rose Bliss',
      desc: 'Fragrant rose nectar, chilled lychee & crushed ice',
      image: '/assets/dishes/mocktails/lychee_rose.png',
    },
  },
  {
    id: 'spice-and-sea',
    label: 'Signature Dishes 02 · Spice & Sea',
    topColor: '#634128',
    topPlateBg: '#4A2E1B',
    topAccent: '#EFE0CA',
    bottomColor: '#9A6338',
    bottomPlateBg: '#784A27',
    bottomAccent: '#FAF6EE',
    topDish: {
      num: '03.',
      name: 'Paneer Velluli Karam',
      desc: 'Fiery garlic-chili tossed cottage cheese, Telugu style',
      image: '/assets/dishes/signatures/3_Paneer_Velluli_Karam.png',
      fit: 'contain',
    },
    bottomDish: {
      num: '04.',
      name: 'Pepper Prawns Fry',
      desc: 'Crisp pan-tossed prawns glazed in cracked black pepper',
      image: '/assets/dishes/signatures/4_prawns.png',
      fit: 'contain',
    },
    leftDrink: {
      num: '03.',
      name: 'Blue Lagoon',
      desc: 'Sparkling citrus cooler with zesty blue curaçao notes',
      image: '/assets/dishes/mocktails/Blue_Lagoon.png',
    },
    rightDrink: {
      num: '04.',
      name: 'Virgin Mojito',
      desc: 'Muddled garden mint, fresh lime & sparkling soda',
      image: '/assets/dishes/mocktails/Virgin_Mojito.png',
    },
  },
  {
    id: 'wok-and-bowls',
    label: 'Signature Dishes 03 · Wok & Bowls',
    topColor: '#3B2415',
    topPlateBg: '#2C1B10',
    topAccent: '#DFC9A8',
    bottomColor: '#A67C52',
    bottomPlateBg: '#805E3C',
    bottomAccent: '#FAF6EE',
    topDish: {
      num: '05.',
      name: 'Mexican Veggies Rice Bowl',
      desc: 'Spiced Mexican veggies layered over herbed rice',
      image: '/assets/dishes/signatures/5_Mexican_Veggies_Rice_Bowl.png',
      fit: 'contain',
    },
    bottomDish: {
      num: '06.',
      name: 'Schezwan Chicken Rice Bowl',
      desc: 'Wok-tossed Schezwan chicken over aromatic fried rice',
      image: '/assets/dishes/signatures/6_Schezwan_Chicken_Rice_Bowl.png',
      fit: 'contain',
    },
    leftDrink: {
      num: '05.',
      name: 'Green Apple Mint Sprinkler',
      desc: 'Crisp green apple fizz with cool crushed mint',
      image: '/assets/dishes/mocktails/Green Apple Mint Sprinkler.png',
    },
    rightDrink: {
      num: '06.',
      name: 'Fresh Lemonade',
      desc: 'Hand-squeezed lemon refresher poured over crystal ice',
      image: '/assets/dishes/mocktails/Fresh_Lemonade.png',
    },
  },
  {
    id: 'royal-feast',
    label: 'Signature Dishes 04 · Royal Feast',
    topColor: '#7A4A2A',
    topPlateBg: '#5C361D',
    topAccent: '#F5E4CE',
    bottomColor: '#4A2E1B',
    bottomPlateBg: '#362012',
    bottomAccent: '#E7D5BC',
    topDish: {
      num: '07.',
      name: 'Mixed Meat Biryani',
      desc: 'Slow-cooked Hyderabadi dum biryani with tender mixed meats',
      image: '/assets/dishes/signatures/7_mixed_meet_biryani.png',
      fit: 'contain',
    },
    bottomDish: {
      num: '08.',
      name: 'Kaju Paneer Biryani',
      desc: 'Roasted cashews & soft paneer layered in fragrant basmati',
      image: '/assets/dishes/signatures/8_kaju panneer.jpeg',
      fit: 'cover',
    },
    leftDrink: {
      num: '07.',
      name: 'Cranberry Orange Punch',
      desc: 'Tangy cranberry & bright Valencia orange chilled punch',
      image: '/assets/dishes/mocktails/Orange_Ice_Tea.png',
    },
    rightDrink: {
      num: '08.',
      name: 'Sunrise Delight',
      desc: 'Layered tropical citrus & grenadine sunset cooler',
      image: '/assets/dishes/mocktails/Sunrise_Delight.png',
    },
  },
  {
    id: 'sweet-classics',
    label: 'Signature Dishes 05 · Sweet Classics',
    topColor: '#5C3820',
    topPlateBg: '#422614',
    topAccent: '#F2E0C8',
    bottomColor: '#8F5A34',
    bottomPlateBg: '#6B4224',
    bottomAccent: '#FAF6EE',
    topDish: {
      num: '09.',
      name: 'Triple Flavor Scoops',
      desc: 'Three classic artisanal ice cream scoops served chilled',
      image: '/assets/dishes/signatures/9_three_flavour_icecream.png',
      fit: 'contain',
    },
    bottomDish: {
      num: '10.',
      name: 'Putharekula Ice Cream',
      desc: 'Crisp Andhra paper-sweet wrapped around creamy ice cream',
      image: '/assets/dishes/signatures/10_Putharekula_Ice_Cream.png',
      fit: 'contain',
    },
    leftDrink: {
      num: '09.',
      name: 'Virgin Blueberry',
      desc: 'Tangy wild blueberry crush topped with sparkling chill',
      image: '/assets/dishes/mocktails/Virgin_Blueberry.png',
    },
    rightDrink: {
      num: '10.',
      name: 'Summer Rose',
      desc: 'Silky floral rose cooler crafted for warm evenings',
      image: '/assets/dishes/mocktails/Summer_Rose.png',
    },
  },
];

export const SignatureDishes: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const inView = useInView(sectionRef, { amount: 0.35, once: false });
  const [comboIdx, setComboIdx] = useState(0);

  const combo = SIGNATURE_SETS[comboIdx];

  // Auto-cycle through all 5 signature dish showcases every 5 seconds while in view
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !inView) return;

    const timer = window.setInterval(() => {
      setComboIdx((i) => (i + 1) % SIGNATURE_SETS.length);
    }, 5200);

    return () => window.clearInterval(timer);
  }, [inView]);

  return (
    <section
      ref={sectionRef}
      id="signatures"
      aria-labelledby="signatures-heading"
      className="bg-theme-champagne relative h-[100svh] min-h-[660px] w-full overflow-hidden border-t border-[#8F5A34]/18 text-[#2C1B10]"
    >
      {/* -------- TOP-LEFT: STACKED CONDENSED DISPLAY TITLE -------- */}
      <motion.div
        initial={false}
        animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
        transition={{ duration: 0.5, ease: EASE_POSTER }}
        className="absolute left-5 top-6 z-30 sm:left-10 sm:top-8 lg:left-14 lg:top-10"
      >
        <h2
          id="signatures-heading"
          className="font-display text-[clamp(2.5rem,6vw,4.5rem)] uppercase leading-[1.08] tracking-[0.03em] text-[#4A2E1B]"
        >
          SIGNATURE
          <br />
          DISHES
        </h2>
      </motion.div>

      {/* -------- TOP-RIGHT: BRAND EMBLEM SHIFTED SLIGHTLY LEFT ON PURE CREAM (NO REPLAY BUTTON) -------- */}
      <div className="absolute right-10 top-6 z-30 sm:right-20 sm:top-8 lg:right-28 lg:top-10">
        <img
          src="/assets/logo.png"
          alt="Macha's Coffee & Kitchen"
          className="h-14 w-14 object-contain opacity-90 mix-blend-multiply sm:h-18 sm:w-18 lg:h-20 lg:w-20"
        />
      </div>

      {/* -------- ANIMATED 4-COMBO POSTER STAGE -------- */}
      <AnimatePresence mode="wait">
        {inView && (
          <motion.div
            key={combo.id}
            initial={{ opacity: 1 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 1 }}
            transition={{ duration: 0.45 }}
            className="absolute inset-0"
          >
            {/* UPPER DIAGONAL PILL SLIDE (Enters from right edge, exits back right) */}
            <div className="pointer-events-none absolute right-[-18%] top-[34%] z-10 w-[86%] origin-center -rotate-[28deg] sm:right-[-10%] sm:top-[30%] sm:w-[66%] lg:right-[-6%] lg:top-[28%] lg:w-[56%]">
              <motion.div
                initial={{ x: 440, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: 440, opacity: 0 }}
                transition={{ duration: 0.85, delay: 0.06, ease: EASE_POSTER }}
                style={{ backgroundColor: combo.topColor }}
                className="flex items-center gap-4 rounded-l-full py-2.5 pl-2.5 pr-10 text-[#FAF6F0] shadow-[0_20px_38px_-14px_rgba(31,59,40,0.4)] sm:gap-6 sm:py-3 sm:pl-3 sm:pr-16"
              >
                <motion.div
                  initial={{ rotate: 35, scale: 0.85 }}
                  animate={{ rotate: 0, scale: 1 }}
                  exit={{ rotate: 25, scale: 0.88 }}
                  transition={{ duration: 0.9, delay: 0.08, ease: EASE_POSTER }}
                  style={{ backgroundColor: combo.topPlateBg }}
                  className="h-24 w-24 shrink-0 overflow-hidden rounded-full shadow-[0_12px_22px_rgba(12,26,17,0.45)] sm:h-34 sm:w-34 lg:h-40 lg:w-40"
                >
                  <img
                    src={combo.topDish.image}
                    alt={combo.topDish.name}
                    loading="lazy"
                    decoding="async"
                    className={`h-full w-full rotate-[28deg] ${
                      combo.topDish.fit === 'cover'
                        ? 'scale-105 object-cover'
                        : 'p-1.5 object-contain'
                    }`}
                  />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.42, delay: 0.78, ease: EASE_POSTER }}
                  className="min-w-0 py-1"
                >
                  <span
                    style={{ color: combo.topAccent }}
                    className="font-mono-readout block text-[10px] font-bold tracking-[0.14em] sm:text-xs"
                  >
                    {combo.topDish.num}
                  </span>
                  <h3 className="mt-0.5 text-sm font-bold leading-tight text-[#FAF6F0] sm:text-lg">
                    {combo.topDish.name}
                  </h3>
                  <p className="mt-0.5 max-w-[190px] text-[10px] leading-snug text-[#FAF6F0]/80 sm:text-[11px]">
                    {combo.topDish.desc}
                  </p>
                </motion.div>
              </motion.div>
            </div>

            {/* LOWER DIAGONAL PILL SLIDE (Enters from left edge, exits back left) */}
            <div className="pointer-events-none absolute bottom-[14%] left-[-18%] z-10 w-[86%] origin-center -rotate-[28deg] sm:bottom-[14%] sm:left-[-10%] sm:w-[66%] lg:bottom-[15%] lg:left-[-6%] lg:w-[56%]">
              <motion.div
                initial={{ x: -440, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: -440, opacity: 0 }}
                transition={{ duration: 0.85, delay: 0.12, ease: EASE_POSTER }}
                style={{ backgroundColor: combo.bottomColor }}
                className="flex flex-row-reverse items-center gap-4 rounded-r-full py-2.5 pl-10 pr-2.5 text-[#FAF6F0] shadow-[0_20px_38px_-14px_rgba(120,55,30,0.4)] sm:gap-6 sm:py-3 sm:pl-16 sm:pr-3"
              >
                <motion.div
                  initial={{ rotate: -35, scale: 0.85 }}
                  animate={{ rotate: 0, scale: 1 }}
                  exit={{ rotate: -25, scale: 0.88 }}
                  transition={{ duration: 0.9, delay: 0.14, ease: EASE_POSTER }}
                  style={{ backgroundColor: combo.bottomPlateBg }}
                  className="h-24 w-24 shrink-0 overflow-hidden rounded-full shadow-[0_12px_22px_rgba(48,22,12,0.45)] sm:h-34 sm:w-34 lg:h-40 lg:w-40"
                >
                  <img
                    src={combo.bottomDish.image}
                    alt={combo.bottomDish.name}
                    loading="lazy"
                    decoding="async"
                    className={`h-full w-full rotate-[28deg] ${
                      combo.bottomDish.fit === 'cover'
                        ? 'scale-105 object-cover'
                        : 'p-1.5 object-contain'
                    }`}
                  />
                </motion.div>

                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.42, delay: 0.86, ease: EASE_POSTER }}
                  className="min-w-0 py-1 text-right"
                >
                  <span
                    style={{ color: combo.bottomAccent }}
                    className="font-mono-readout block text-[10px] font-bold tracking-[0.14em] sm:text-xs"
                  >
                    {combo.bottomDish.num}
                  </span>
                  <h3 className="mt-0.5 text-sm font-bold leading-tight text-[#FAF6F0] sm:text-lg">
                    {combo.bottomDish.name}
                  </h3>
                  <p className="ml-auto mt-0.5 max-w-[190px] text-[10px] leading-snug text-[#FAF6F0]/85 sm:text-[11px]">
                    {combo.bottomDish.desc}
                  </p>
                </motion.div>
              </motion.div>
            </div>

            {/* LEFT DRINK IN OPEN CREAM TRIANGLE */}
            <motion.div
              initial={{ x: -140, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: -140, opacity: 0 }}
              transition={{ duration: 0.78, delay: 0.2, ease: EASE_POSTER }}
              className="absolute left-[4%] top-[28%] z-20 flex flex-col items-start sm:left-[12%] sm:top-[27%] lg:left-[18%] lg:top-[26%]"
            >
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.42, delay: 0.94, ease: EASE_POSTER }}
                className="mb-2 max-w-[145px] sm:max-w-[175px]"
              >
                <span className="font-mono-readout block text-sm font-extrabold leading-none text-[#4A2E1B] sm:text-lg">
                  {combo.leftDrink.num}
                </span>
                <h3 className="mt-1 text-xs font-bold leading-tight text-[#4A2E1B] sm:text-sm">
                  {combo.leftDrink.name}
                </h3>
                <p className="mt-0.5 text-[10px] leading-snug text-[#2C1B10]/70 sm:text-[11px]">
                  {combo.leftDrink.desc}
                </p>
              </motion.div>

              <img
                src={combo.leftDrink.image}
                alt={combo.leftDrink.name}
                loading="lazy"
                decoding="async"
                className="h-30 w-30 object-contain drop-shadow-[0_14px_18px_rgba(58,36,22,0.22)] sm:h-40 sm:w-40 lg:h-46 lg:w-46"
              />
            </motion.div>

            {/* RIGHT DRINK IN OPEN CREAM TRIANGLE */}
            <motion.div
              initial={{ x: 140, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              exit={{ x: 140, opacity: 0 }}
              transition={{ duration: 0.78, delay: 0.2, ease: EASE_POSTER }}
              className="absolute bottom-[13%] right-[4%] z-20 flex flex-col items-end sm:bottom-[12%] sm:right-[12%] lg:bottom-[14%] lg:right-[18%]"
            >
              <img
                src={combo.rightDrink.image}
                alt={combo.rightDrink.name}
                loading="lazy"
                decoding="async"
                className="h-30 w-30 object-contain drop-shadow-[0_14px_18px_rgba(58,36,22,0.22)] sm:h-40 sm:w-40 lg:h-46 lg:w-46"
              />

              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.42, delay: 1.02, ease: EASE_POSTER }}
                className="mt-2 max-w-[145px] text-right sm:max-w-[175px]"
              >
                <span className="font-mono-readout block text-sm font-extrabold leading-none text-[#8F5A34] sm:text-lg">
                  {combo.rightDrink.num}
                </span>
                <h3 className="mt-1 text-xs font-bold leading-tight text-[#2C1B10] sm:text-sm">
                  {combo.rightDrink.name}
                </h3>
                <p className="mt-0.5 text-[10px] leading-snug text-[#2C1B10]/70 sm:text-[11px]">
                  {combo.rightDrink.desc}
                </p>
              </motion.div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* -------- BOTTOM-LEFT: SUBTLE 5-SLIDE INDICATOR PILLS -------- */}
      <div className="absolute bottom-5 left-5 z-30 flex items-center gap-3 sm:bottom-7 sm:left-10 lg:left-14">
        <div className="flex items-center gap-1.5">
          {SIGNATURE_SETS.map((c, idx) => (
            <button
              key={c.id}
              type="button"
              aria-label={c.label}
              onClick={() => setComboIdx(idx)}
              className="flex min-h-[28px] cursor-pointer items-center px-0.5"
            >
              <span
                className={`block h-1.5 rounded-full transition-all duration-300 ${
                  idx === comboIdx ? 'w-7 bg-[#4A2E1B]' : 'w-2 bg-[#C9B393] hover:bg-[#B39772]'
                }`}
              />
            </button>
          ))}
        </div>
        <span className="font-mono-readout hidden text-[10px] font-semibold uppercase tracking-[0.14em] text-[#4A2E1B]/65 sm:inline">
          {combo.label}
        </span>
      </div>

      {/* -------- BOTTOM-RIGHT: MINIMAL VENUE FOOTER -------- */}
      <div className="absolute bottom-5 right-5 z-30 text-right sm:bottom-7 sm:right-10 lg:right-14">
        <p className="font-mono-readout text-[10px] font-bold uppercase tracking-[0.16em] text-[#4A2E1B]">
          MACHA&apos;S COFFEE &amp; KITCHEN
        </p>
        <p className="mt-0.5 text-[10px] text-[#2C1B10]/60">
          Beside Star Zudio, Sagar Ring Road · Daily 11 AM – 11 PM
        </p>
      </div>
    </section>
  );
};
