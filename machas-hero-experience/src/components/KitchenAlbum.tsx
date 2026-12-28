import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, MapPin, X } from 'lucide-react';
import { drive, pauseScroll, resumeScroll, scrollToTarget } from '../lib/scroll-engine';
import { clamp, range } from '../lib/scroll-math';

interface AlbumPhoto {
  id: string;
  title: string;
  course: string;
  price?: number;
  image: string;
  alt: string;
  story: string;
}

const PHOTOS: Record<string, AlbumPhoto> = {
  bangloPockets: {
    id: 'banglo-chicken-pockets',
    title: 'Banglo Chicken Pockets',
    course: 'Signature Starter',
    price: 269,
    image: '/assets/dishes/banglo-chicken-pockets.jpg',
    alt: 'Crispy golden flaky Banglo Chicken Pockets served with creamy spiced dip',
    story:
      'Flaky golden pastry pockets stuffed with spiced shredded chicken and curry leaves, served warm with our creamy house chili dip.',
  },
  putharekula: {
    id: 'putharekula-ice-cream',
    title: 'Putharekula Ice Cream (2 Nos)',
    course: 'Local Classic',
    price: 159,
    image: '/assets/dishes/signatures/10_Putharekula_Ice_Cream.png',
    alt: 'Crisp Andhra paper-sweet Putharekula wrapped around creamy ice cream',
    story:
      'Delicate, crisp Andhra paper-sweet layered with jaggery, nuts, and creamy chilled ice cream — a beloved Macha’s signature.',
  },
  mocha: {
    id: 'mocha',
    title: 'Signature Mocha Coffee',
    course: 'Slow Pours',
    price: 179,
    image: '/assets/dishes/mocha.jpg',
    alt: 'Signature cocoa mocha latte art poured in a glass mug',
    story:
      'Rich dark cocoa swirled into fresh double-shot espresso microfoam — velvety, aromatic, and balanced.',
  },
  kaapiPour: {
    id: 'kaapiPour',
    title: "Macha's House Filter Coffee",
    course: 'Slow Pours',
    price: 159,
    image: '/assets/dishes/machas-coffee.jpg',
    alt: 'High-pour South Indian filter coffee poured into brass davara',
    story:
      'Classic South Indian high-pour filter coffee steeped slow and pulled frothy in traditional brass davara.',
  },
  brownie: {
    id: 'brownie',
    title: 'Chocolate with Brownie',
    course: 'Sweet Finish',
    price: 189,
    image: '/assets/dishes/brownie.jpg',
    alt: 'Warm molten chocolate poured over dark fudge brownie',
    story:
      'Warm molten dark chocolate poured tableside over a crisp-edged, deeply fudgy house brownie.',
  },
  mango: {
    id: 'mango',
    title: 'Creamy Mango Dessert',
    course: 'Seasonal',
    price: 179,
    image: '/assets/dishes/mango-mocktails.jpg',
    alt: 'Fresh diced mango layered with whipped cream and crushed pistachios',
    story:
      'Fresh golden diced mango layered over chilled whipped cream and finished with crushed green pistachios.',
  },
  watermelon: {
    id: 'watermelon',
    title: 'Watermelon Lychee Fizz',
    course: 'Courtyard Cooler',
    price: 169,
    image: '/assets/dishes/watermelon-fizz.jpg',
    alt: 'Chilled Watermelon Lychee Fizz mocktail served at the courtyard bar',
    story:
      'Pressed chilled watermelon muddled with floral lychee, garden mint, and lime — poured tall for breezy evenings.',
  },
  alfredo: {
    id: 'alfredo',
    title: 'Alfredo Veg Pasta',
    course: 'Kitchen Classic',
    price: 249,
    image: '/assets/dishes/alfredo.jpg',
    alt: 'Creamy parmesan Alfredo pasta with olives, jalapeños, and toasted garlic bread',
    story:
      'Silky parmesan cream coating al-dente penne with olives, peppers, and crisp butter-toasted garlic bread.',
  },
  paneer: {
    id: 'paneer',
    title: 'Smoky Grilled Paneer',
    course: 'From the Grill',
    price: 259,
    image: '/assets/dishes/grilled-paneer.jpg',
    alt: 'Char-grilled spice-marinated paneer brushed with house glaze',
    story:
      'Spice-marinated cottage cheese char-kissed over open flame and glazed just before it leaves the pass.',
  },
  chilliChicken: {
    id: 'chilliChicken',
    title: 'Chilli Chicken Rice Bowl',
    course: 'The OG',
    price: 269,
    image: '/assets/dishes/chilli-chicken.jpg',
    alt: 'Wok-tossed fried rice topped with saucy Indo-Chinese chilli chicken',
    story:
      'The original Macha’s legend — fragrant wok-tossed fried rice paired with glossy Indo-Chinese chilli chicken.',
  },
  broccoli: {
    id: 'broccoli',
    title: 'Broccoli Cheese Pepper',
    course: 'Must Try',
    price: 229,
    image: '/assets/dishes/broccoli.jpg',
    alt: 'Fresh broccoli florets folded into rich aged cheddar cream with cracked black pepper',
    story:
      'Tender green florets folded into rich aged cheddar cream and finished with freshly cracked black pepper.',
  },
};

interface KitchenAlbumProps {
  onVisitClick: () => void;
}

export const KitchenAlbum: React.FC<KitchenAlbumProps> = ({ onVisitClick }) => {
  const stageRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const barRef = useRef<HTMLSpanElement | null>(null);
  const imgRefs = useRef<(HTMLImageElement | null)[]>([]);
  const progressRef = useRef(0);

  const [selectedPhoto, setSelectedPhoto] = useState<AlbumPhoto | null>(null);

  // Lock background Lenis scroll and listen for Escape when the photo lightbox is open
  useEffect(() => {
    if (!selectedPhoto) return;
    pauseScroll();
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedPhoto(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      resumeScroll();
    };
  }, [selectedPhoto]);

  const registerImg = (index: number) => (el: HTMLImageElement | null) => {
    imgRefs.current[index] = el;
  };

  useEffect(() => {
    const stage = stageRef.current;
    const track = trackRef.current;
    if (!stage || !track) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const unsubscribe = drive(stage, (p) => {
      progressRef.current = p;
      const vw = window.innerWidth;
      const k = range(p, 0.02, 0.98);

      const travel = Math.max(0, track.scrollWidth - vw);
      track.style.transform = `translate3d(${-k * travel}px, 0, 0)`;

      if (!reducedMotion) {
        const rects = imgRefs.current.map((img) =>
          img?.parentElement ? img.parentElement.getBoundingClientRect() : null,
        );
        rects.forEach((rect, i) => {
          const img = imgRefs.current[i];
          if (!rect || !img) return;
          if (rect.right < -60 || rect.left > vw + 60) return;
          const off = clamp((rect.left + rect.width / 2 - vw * 0.5) / vw, -1, 1);
          img.style.transform = `translate3d(${off * -22}px, 0, 0) scale(1.09)`;
        });
      }

      if (barRef.current) {
        barRef.current.style.transform = `scaleX(${Math.max(0.1, k)})`;
      }
    });

    return unsubscribe;
  }, []);

  const nudgeScroll = (dir: -1 | 1) => {
    const stage = stageRef.current;
    if (!stage) return;
    const stageTop = stage.getBoundingClientRect().top + window.scrollY;
    const scrollable = Math.max(1, stage.offsetHeight - window.innerHeight);
    const nextP = clamp(progressRef.current + dir * 0.34, 0, 1);
    scrollToTarget(stageTop + nextP * scrollable);
  };

  // Exactly 3 columns visible horizontally on desktop (16px padding each side + two 16px gaps = 64px)
  const colClass =
    'flex h-full w-[82vw] flex-none flex-col md:w-[calc((100vw-64px)/3)]';

  return (
    <>
      {/* ===================== SCROLLTIDE 3-UP SCRAPBOOK KITCHEN ALBUM ===================== */}
      <section
        ref={stageRef}
        id="kitchen-album"
        aria-labelledby="kitchen-album-title"
        className="relative bg-[#F6ECDA] text-[#2C1B10]"
        style={{ height: '380svh' }}
      >
        <div className="sticky top-0 flex h-[100svh] flex-col overflow-hidden bg-[#F6ECDA]">
          {/* -------- COMPACT TOP HEADER -------- */}
          <div className="flex w-full shrink-0 items-center justify-between gap-4 px-4 py-3 sm:px-6 sm:py-3.5">
            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
              <h2
                id="kitchen-album-title"
                className="font-serif-accent text-xl font-semibold leading-tight tracking-[-0.02em] text-[#2C1B10] sm:text-2xl lg:text-3xl"
              >
                Inside <span className="text-[#4A2E1B]">Macha&apos;s</span>
              </h2>
              <span className="font-mono-readout hidden text-[10px] font-medium uppercase tracking-[0.14em] text-[#8F5A34] lg:inline">
                Kitchen Album
              </span>
            </div>

            <div className="mr-14 hidden items-center gap-2 sm:mr-16 sm:flex">
              <button
                type="button"
                onClick={() => nudgeScroll(-1)}
                aria-label="Scroll album backward"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#4A2E1B]/18 bg-[#FAF6EE] text-[#4A2E1B] transition hover:border-[#4A2E1B] hover:bg-white active:scale-95"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => nudgeScroll(1)}
                aria-label="Scroll album forward"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#4A2E1B]/18 bg-[#FAF6EE] text-[#4A2E1B] transition hover:border-[#4A2E1B] hover:bg-white active:scale-95"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* -------- FULL-HEIGHT WARM GOLDEN COFFEE-SAND BOARD (3 columns per viewport, tight gaps) -------- */}
          <div className="bg-theme-sand relative flex min-h-0 flex-1 overflow-hidden border-y border-[#8F5A34]/18">
            <div
              ref={trackRef}
              className="flex h-full items-stretch gap-3 px-4 py-3 will-change-transform md:gap-4 md:py-4"
            >
              {/* COL 1: Full-height feature print (Banglo Chicken Pockets) */}
              <div className={colClass}>
                <button
                  type="button"
                  onClick={() => setSelectedPhoto(PHOTOS.bangloPockets)}
                  className="album-print flex h-full w-full cursor-pointer flex-col text-left transition-transform duration-300 hover:-translate-y-0.5"
                >
                  <span className="album-pin" aria-hidden="true" />
                  <div className="relative min-h-0 flex-1 overflow-hidden bg-[#DDD5C7]">
                    <img
                      ref={registerImg(0)}
                      src={PHOTOS.bangloPockets.image}
                      alt={PHOTOS.bangloPockets.alt}
                      className="h-full w-full object-cover will-change-transform"
                    />
                    <span className="pointer-events-none absolute bottom-2.5 left-2.5 rounded-full bg-[#1A1714]/75 px-3 py-1 text-[11px] font-semibold text-white opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100">
                      {PHOTOS.bangloPockets.title}
                    </span>
                  </div>
                </button>
              </div>

              {/* COL 2: Slow Pours — Wide top photo + Small bottom-left photo + Story */}
              <div className={`${colClass} gap-3`}>
                <button
                  type="button"
                  onClick={() => setSelectedPhoto(PHOTOS.mocha)}
                  className="album-print flex min-h-0 flex-[1.2] w-full cursor-pointer flex-col text-left transition-transform duration-300 hover:-translate-y-0.5"
                >
                  <span className="album-pin" aria-hidden="true" />
                  <div className="min-h-0 flex-1 overflow-hidden bg-[#DDD5C7]">
                    <img
                      ref={registerImg(1)}
                      src={PHOTOS.mocha.image}
                      alt={PHOTOS.mocha.alt}
                      className="h-full w-full object-cover will-change-transform"
                    />
                  </div>
                </button>

                <div className="flex min-h-0 flex-1 items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedPhoto(PHOTOS.kaapiPour)}
                    className="album-print flex h-full w-[46%] flex-none cursor-pointer flex-col text-left transition-transform duration-300 hover:-translate-y-0.5"
                  >
                    <span className="album-pin" aria-hidden="true" />
                    <div className="min-h-0 flex-1 overflow-hidden bg-[#DDD5C7]">
                      <img
                        ref={registerImg(2)}
                        src={PHOTOS.kaapiPour.image}
                        alt={PHOTOS.kaapiPour.alt}
                        className="h-full w-full object-cover will-change-transform"
                      />
                    </div>
                  </button>

                  <div className="min-w-0 flex-1 pr-1">
                    <h3 className="font-serif-accent text-lg font-medium italic text-[#4A2E1B] lg:text-xl">
                      Slow Pours
                    </h3>
                    <p className="mt-1 line-clamp-3 text-xs leading-[1.55] text-[#2C1B10]/75 lg:text-[13px] xl:line-clamp-none">
                      Rich cocoa mochas, classic brass-davara South Indian pours, and chilled fruit
                      mocktails poured fresh behind the bar.
                    </p>
                  </div>
                </div>
              </div>

              {/* COL 3: Stacked 2-photo vertical strip (Brownie + Mango) */}
              <div className={colClass}>
                <div className="album-print flex h-full w-full flex-col gap-2">
                  <span className="album-pin" aria-hidden="true" />
                  <button
                    type="button"
                    onClick={() => setSelectedPhoto(PHOTOS.brownie)}
                    className="block min-h-0 flex-1 w-full cursor-pointer overflow-hidden bg-[#DDD5C7]"
                  >
                    <img
                      ref={registerImg(3)}
                      src={PHOTOS.brownie.image}
                      alt={PHOTOS.brownie.alt}
                      className="h-full w-full object-cover will-change-transform"
                    />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedPhoto(PHOTOS.mango)}
                    className="block min-h-0 flex-1 w-full cursor-pointer overflow-hidden bg-[#DDD5C7]"
                  >
                    <img
                      ref={registerImg(4)}
                      src={PHOTOS.mango.image}
                      alt={PHOTOS.mango.alt}
                      className="h-full w-full object-cover will-change-transform"
                    />
                  </button>
                </div>
              </div>

              {/* COL 4: Full-height hero print (Watermelon Lychee Fizz) */}
              <div className={colClass}>
                <button
                  type="button"
                  onClick={() => setSelectedPhoto(PHOTOS.watermelon)}
                  className="album-print flex h-full w-full cursor-pointer flex-col text-left transition-transform duration-300 hover:-translate-y-0.5"
                >
                  <span className="album-pin" aria-hidden="true" />
                  <div className="min-h-0 flex-1 overflow-hidden bg-[#DDD5C7]">
                    <img
                      ref={registerImg(5)}
                      src={PHOTOS.watermelon.image}
                      alt={PHOTOS.watermelon.alt}
                      className="h-full w-full object-cover will-change-transform"
                    />
                  </div>
                </button>
              </div>

              {/* COL 5: Craft & Classics — Wide top Alfredo + Bottom Putharekula & Story */}
              <div className={`${colClass} gap-3`}>
                <button
                  type="button"
                  onClick={() => setSelectedPhoto(PHOTOS.alfredo)}
                  className="album-print flex min-h-0 flex-[1.2] w-full cursor-pointer flex-col text-left transition-transform duration-300 hover:-translate-y-0.5"
                >
                  <span className="album-pin" aria-hidden="true" />
                  <div className="min-h-0 flex-1 overflow-hidden bg-[#DDD5C7]">
                    <img
                      ref={registerImg(6)}
                      src={PHOTOS.alfredo.image}
                      alt={PHOTOS.alfredo.alt}
                      className="h-full w-full object-cover will-change-transform"
                    />
                  </div>
                </button>

                <div className="flex min-h-0 flex-1 items-center gap-3">
                  <button
                    type="button"
                    onClick={() => setSelectedPhoto(PHOTOS.putharekula)}
                    className="album-print flex h-full w-[46%] flex-none cursor-pointer flex-col text-left transition-transform duration-300 hover:-translate-y-0.5"
                  >
                    <span className="album-pin" aria-hidden="true" />
                    <div className="flex min-h-0 flex-1 items-center justify-center overflow-hidden bg-gradient-to-b from-[#EFE5D3] to-[#DFCEB2] p-2">
                      <img
                        ref={registerImg(7)}
                        src={PHOTOS.putharekula.image}
                        alt={PHOTOS.putharekula.alt}
                        className="h-full w-full object-contain drop-shadow-[0_10px_14px_rgba(44,27,16,0.22)] will-change-transform"
                      />
                    </div>
                  </button>

                  <div className="min-w-0 flex-1 pr-1">
                    <h3 className="font-serif-accent text-lg font-medium italic text-[#4A2E1B] lg:text-xl">
                      Craft &amp; Classics
                    </h3>
                    <p className="mt-1 line-clamp-3 text-xs leading-[1.55] text-[#2C1B10]/75 lg:text-[13px] xl:line-clamp-none">
                      Silky parmesan Alfredo pasta, crisp Putharekula ice cream, and warm garlic bread —
                      made from scratch for unhurried dinners.
                    </p>
                  </div>
                </div>
              </div>

              {/* COL 6: Stacked Grill & Wok Favorites (Paneer + Chilli Chicken) */}
              <div className={colClass}>
                <div className="album-print flex h-full w-full flex-col gap-2">
                  <span className="album-pin" aria-hidden="true" />
                  <button
                    type="button"
                    onClick={() => setSelectedPhoto(PHOTOS.paneer)}
                    className="block min-h-0 flex-1 w-full cursor-pointer overflow-hidden bg-[#DDD5C7]"
                  >
                    <img
                      ref={registerImg(8)}
                      src={PHOTOS.paneer.image}
                      alt={PHOTOS.paneer.alt}
                      className="h-full w-full object-cover will-change-transform"
                    />
                  </button>
                  <button
                    type="button"
                    onClick={() => setSelectedPhoto(PHOTOS.chilliChicken)}
                    className="block min-h-0 flex-1 w-full cursor-pointer overflow-hidden bg-[#DDD5C7]"
                  >
                    <img
                      ref={registerImg(9)}
                      src={PHOTOS.chilliChicken.image}
                      alt={PHOTOS.chilliChicken.alt}
                      className="h-full w-full object-cover will-change-transform"
                    />
                  </button>
                </div>
              </div>

              {/* COL 7: Visit Macha's — Broccoli Cheese Pepper Dish Photo + Story & CTA */}
              <div className={`${colClass} gap-3`}>
                <button
                  type="button"
                  onClick={() => setSelectedPhoto(PHOTOS.broccoli)}
                  className="album-print flex min-h-0 flex-[1.25] w-full cursor-pointer flex-col text-left transition-transform duration-300 hover:-translate-y-0.5"
                >
                  <span className="album-pin" aria-hidden="true" />
                  <div className="min-h-0 flex-1 overflow-hidden bg-[#DDD5C7]">
                    <img
                      ref={registerImg(10)}
                      src={PHOTOS.broccoli.image}
                      alt={PHOTOS.broccoli.alt}
                      className="h-full w-full object-cover will-change-transform"
                    />
                  </div>
                </button>

                <div className="flex min-h-0 flex-1 flex-col justify-center px-1">
                  <h3 className="font-serif-accent text-lg font-medium italic text-[#4A2E1B] lg:text-xl">
                    Visit Macha&apos;s
                  </h3>
                  <p className="mt-1 line-clamp-3 text-xs leading-[1.55] text-[#2C1B10]/75 lg:text-[13px] xl:line-clamp-none">
                    Beside Star Zudio, near Sagar Ring Road. Walk in for dine-in, drive-through, or
                    curbside pickup daily from 11 AM to 11 PM.
                  </p>
                  <div className="mt-3">
                    <button
                      type="button"
                      onClick={onVisitClick}
                      className="inline-flex min-h-[40px] cursor-pointer items-center gap-1.5 rounded-full bg-[#4A2E1B] px-5 py-2 text-[11px] font-bold tracking-[0.12em] text-[#FAF6EE] shadow-sm transition hover:bg-[#362012] active:scale-95"
                    >
                      <MapPin className="h-3.5 w-3.5" />
                      VISIT US
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* -------- COMPACT BOTTOM PROGRESS BAR -------- */}
          <div className="flex w-full shrink-0 items-center justify-between gap-4 bg-[#FAF6EE] px-4 py-3 sm:px-6">
            <div className="relative h-[2px] w-36 overflow-hidden bg-[#4A2E1B]/18 sm:w-52">
              <span
                ref={barRef}
                className="absolute inset-0 origin-left bg-[#4A2E1B]"
                style={{ transform: 'scaleX(0.1)' }}
              />
            </div>

            <p className="font-mono-readout text-[10px] font-medium uppercase tracking-[0.15em] text-[#2C1B10]/55">
              SCROLL TO EXPLORE · CLICK ANY PHOTO TO VIEW
            </p>
          </div>
        </div>
      </section>

      {/* ===================== PHOTO LIGHTBOX MODAL ===================== */}
      <AnimatePresence>
        {selectedPhoto && (
          <motion.div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedPhoto(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="lightbox-title"
              className="relative w-full max-w-lg overflow-hidden rounded-3xl bg-white shadow-2xl"
              initial={{ scale: 0.94, opacity: 0, y: 18 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.94, opacity: 0, y: 18 }}
              transition={{ type: 'spring', stiffness: 320, damping: 28 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#F4EFE6]">
                <img
                  src={selectedPhoto.image}
                  alt={selectedPhoto.alt}
                  className="h-full w-full object-cover"
                />
                <button
                  type="button"
                  onClick={() => setSelectedPhoto(null)}
                  aria-label="Close photo"
                  className="absolute right-3.5 top-3.5 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-sm transition hover:bg-black/65"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>

              <div className="bg-[#FAF6EE] p-6">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono-readout text-[10px] font-semibold uppercase tracking-[0.16em] text-[#8F5A34]">
                    {selectedPhoto.course}
                  </span>
                  {selectedPhoto.price && (
                    <span className="tabular-nums text-sm font-extrabold text-[#4A2E1B]">
                      ₹{selectedPhoto.price}
                    </span>
                  )}
                </div>
                <h3
                  id="lightbox-title"
                  className="font-serif-accent mt-1 text-2xl font-semibold text-[#2C1B10]"
                >
                  {selectedPhoto.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#2C1B10]/75">
                  {selectedPhoto.story}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
