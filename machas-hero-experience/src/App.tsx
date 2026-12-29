import React, { Suspense, lazy, useCallback, useEffect, useRef, useState } from 'react';
import {
  Link,
  NavLink,
  Navigate,
  Route,
  Routes,
  useLocation,
  useNavigate,
} from 'react-router-dom';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useSpring,
  useTransform,
  PanInfo,
} from 'framer-motion';
import { MapPin, Coffee, Sparkles, Star, Menu, X } from 'lucide-react';
import { DRINKS, DrinkItem } from './data/drinks';
import { FloatingContactDock } from './components/FloatingContactDock';
import { IntroMascotExperience } from './components/IntroMascotExperience';
import { APP_ROUTES, PageHeader } from './components/PageHeader';
import { startScroll, resetScrollTop, pauseScroll, resumeScroll } from './lib/scroll-engine';
import { getRouteSeo, useRouteSeo } from './lib/routeSeo';

const OrderModal = lazy(() =>
  import('./components/OrderModal').then((m) => ({ default: m.OrderModal })),
);
const KitchenAlbum = lazy(() =>
  import('./components/KitchenAlbum').then((m) => ({ default: m.KitchenAlbum })),
);
const AboutSection = lazy(() =>
  import('./components/AboutSection').then((m) => ({ default: m.AboutSection })),
);
const SignatureDishes = lazy(() =>
  import('./components/SignatureDishes').then((m) => ({ default: m.SignatureDishes })),
);
const MenuSection = lazy(() =>
  import('./components/MenuSection').then((m) => ({ default: m.MenuSection })),
);
const CourtyardSection = lazy(() =>
  import('./components/CourtyardAndReviews').then((m) => ({ default: m.CourtyardSection })),
);
const ReviewsSection = lazy(() =>
  import('./components/CourtyardAndReviews').then((m) => ({ default: m.ReviewsSection })),
);
const InstagramReelsSection = lazy(() =>
  import('./components/InstagramReelsSection').then((m) => ({
    default: m.InstagramReelsSection,
  })),
);
const SpacesAndEventsSection = lazy(() =>
  import('./components/SpacesAndEventsSection').then((m) => ({
    default: m.SpacesAndEventsSection,
  })),
);
const VisitFooter = lazy(() =>
  import('./components/VisitFooter').then((m) => ({ default: m.VisitFooter })),
);
const ReviewAndPayPage = lazy(() =>
  import('./features/review-pay/ReviewAndPayPage').then((m) => ({
    default: m.ReviewAndPayPage,
  })),
);

const SLOTS = [-2, -1, 0, 1, 2] as const;

function wrapIndex(step: number, length: number) {
  return ((step % length) + length) % length;
}

export default function App() {
  const location = useLocation();
  const navigate = useNavigate();
  useRouteSeo(location.pathname);
  const routeSeo = getRouteSeo(location.pathname);
  const isHome = location.pathname === '/';
  const isPayPage = location.pathname === '/pay';

  const [step, setStep] = useState(0);
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false,
  );
  const [orderDrink, setOrderDrink] = useState<DrinkItem | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [heroInView, setHeroInView] = useState(true);
  const [scrolledPastHeader, setScrolledPastHeader] = useState(false);
  const [activeHomeRoute, setActiveHomeRoute] = useState<string>('/');
  const [introDone, setIntroDone] = useState(false);
  const heroRef = useRef<HTMLDivElement | null>(null);

  // Reset scroll to top cleanly whenever the route changes
  useEffect(() => {
    setMobileMenuOpen(false);
    setActiveHomeRoute(location.pathname);
    resetScrollTop();
  }, [location.pathname]);

  // Scroll-spy on Home (/): highlight whichever section is currently in view in the floating nav
  useEffect(() => {
    if (!isHome) return;
    const sectionMap: { id: string; route: string }[] = [
      { id: 'hero', route: '/' },
      { id: 'signatures', route: '/signatures' },
      { id: 'menu', route: '/menu' },
      { id: 'about', route: '/about' },
      { id: 'reviews', route: '/reviews' },
      { id: 'courtyard', route: '/courtyard' },
      { id: 'spaces', route: '/booking' },
      { id: 'reels', route: '/reels' },
      { id: 'visit', route: '/visit' },
    ];

    const observed = new Map<Element, string>();

    const io = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!visible) return;
        const route = observed.get(visible.target);
        if (route) setActiveHomeRoute(route);
      },
      { rootMargin: '-30% 0px -45% 0px', threshold: [0.05, 0.25, 0.5] },
    );

    const syncSections = () => {
      sectionMap.forEach(({ id, route }) => {
        const el = document.getElementById(id);
        if (el && !observed.has(el)) {
          observed.set(el, route);
          io.observe(el);
        }
      });
    };

    syncSections();
    const mo = new MutationObserver(syncSections);
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      mo.disconnect();
      io.disconnect();
    };
  }, [isHome]);

  const activeIndex = wrapIndex(step, DRINKS.length);
  const activeDrink = DRINKS[activeIndex];

  // Subtle cursor parallax for desktop depth
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 24 });
  const wordX = useTransform(smoothX, [-0.5, 0.5], [-8, 8]);

  const goNext = useCallback(() => setStep((s) => s + 1), []);
  const goPrev = useCallback(() => setStep((s) => s - 1), []);

  // Start Scrolltide's single page-wide rAF + Lenis scroll loop once
  useEffect(() => {
    return startScroll();
  }, []);

  // Track viewport breakpoint for exact desktop vs mobile choreography
  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < 768);
    window.addEventListener('resize', onResize);
    return () => window.removeEventListener('resize', onResize);
  }, []);

  // Pause hero auto-play and show floating mini-nav once the hero scrolls out of view (Home only)
  useEffect(() => {
    if (!isHome) {
      setHeroInView(false);
      return;
    }

    let observedEl: HTMLElement | null = null;
    const io = new IntersectionObserver(
      ([entry]) => setHeroInView(entry.isIntersecting),
      { threshold: 0.15 },
    );

    const attach = () => {
      const el = heroRef.current ?? document.getElementById('hero');
      if (el && el !== observedEl) {
        if (observedEl) io.unobserve(observedEl);
        observedEl = el;
        io.observe(el);
      }
    };

    setHeroInView(true);
    attach();
    const mo = new MutationObserver(attach);
    mo.observe(document.body, { childList: true, subtree: true });

    return () => {
      mo.disconnect();
      io.disconnect();
    };
  }, [isHome]);

  // Track scroll past inner page header so the top-right 3-bars button appears cleanly
  useEffect(() => {
    if (isHome) {
      setScrolledPastHeader(false);
      return;
    }
    const onScroll = () => setScrolledPastHeader(window.scrollY > 80);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [isHome]);

  // Lock background scroll when mobile menu drawer is open
  useEffect(() => {
    if (!mobileMenuOpen) return;
    pauseScroll();
    return () => resumeScroll();
  }, [mobileMenuOpen]);

  // Keyboard navigation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (mobileMenuOpen) {
        if (e.key === 'Escape') setMobileMenuOpen(false);
        return;
      }
      if (orderDrink) {
        if (e.key === 'Escape') setOrderDrink(null);
        return;
      }
      if (!heroInView) return;
      if (e.key === 'ArrowRight') goNext();
      if (e.key === 'ArrowLeft') goPrev();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [goNext, goPrev, orderDrink, mobileMenuOpen, heroInView]);

  // Continuous automatic carousel animation (pauses during intro, offscreen, under reduced motion, or while modal/drawer is open)
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !introDone || !heroInView || orderDrink || mobileMenuOpen) return;
    const timer = window.setInterval(() => {
      setStep((s) => s + 1);
    }, 3200);
    return () => window.clearInterval(timer);
  }, [introDone, heroInView, orderDrink, mobileMenuOpen]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (isMobile) return;
    const rect = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5);
  };

  const handlePanEnd = (_: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    if (info.offset.x < -45 || info.velocity.x < -300) {
      goNext();
    } else if (info.offset.x > 45 || info.velocity.x > 300) {
      goPrev();
    }
  };

  // Semicircle carousel geometry + true z-index layering:
  // - Active center product (0): at the apex of the semicircle, IN FRONT of the white arch (zIndex 35),
  //   100% visible all the way to its base, resting cleanly on the arch crest.
  // - Side products (±1): lower along the semicircle slopes, BEHIND the white arch (zIndex 18),
  //   so only their upper portion peeks cleanly above the curve.
  // - Off-stage products (±2): further down the semicircle arc for smooth circular entry/exit.
  const getSlotProps = (offset: number, drink: DrinkItem) => {
    const isCenter = offset === 0;
    const isSide = Math.abs(offset) === 1;

    if (isCenter) {
      return {
        x: 0,
        y: (isMobile ? -6 : -8) + drink.imageOffsetY * 0.4,
        scale: drink.imageScale,
        opacity: 1,
        rotate: 0,
        zIndex: 35,
      };
    }

    if (isSide) {
      const sideX = isMobile ? offset * 210 : offset * 355;
      const sideY = isMobile ? 96 : 132;
      return {
        x: sideX,
        y: sideY + drink.imageOffsetY * 0.3,
        scale: (isMobile ? 0.6 : 0.66) * drink.imageScale,
        opacity: 0.96,
        rotate: offset * 8,
        zIndex: 18,
      };
    }

    // Off-stage entry/exit slot (±2) continuing the semicircle downward
    return {
      x: isMobile ? offset * 280 : offset * 520,
      y: isMobile ? 210 : 270,
      scale: 0.38,
      opacity: 0,
      rotate: offset * 18,
      zIndex: 12,
    };
  };

  const heroBlock = (
    <div
      ref={heroRef}
      id="hero"
      className="relative flex min-h-[100svh] w-full flex-col bg-[#F6ECDA]"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => {
        mouseX.set(0);
        mouseY.set(0);
      }}
    >
      {/* ===================== LIGHT COFFEE-BEIGE & GOLDISH HERO STAGE ===================== */}
      <section className="relative flex flex-1 flex-col justify-between overflow-hidden">
        <h1 className="sr-only">
          Macha&apos;s Coffee &amp; Kitchen — Open-Air Café &amp; Restaurant near LB Nagar &amp;
          Sagar Ring Road, Hyderabad
        </h1>
        {/* Sunlit light coffee-beige & warm antique gold radial backdrop */}
        <div
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 84% 76% at 50% 40%, #EFE2C6 0%, #DEC69E 52%, #C6A26E 100%)',
          }}
        />

        {/* Subtle per-drink sunlit golden aura behind the active cup */}
        <AnimatePresence mode="sync">
          <motion.div
            key={activeDrink.id}
            className="pointer-events-none absolute inset-0"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            style={{
              background: `radial-gradient(circle 44% at 50% 50%, ${activeDrink.haloGlow} 0%, rgba(255,255,255,0) 72%)`,
            }}
          />
        </AnimatePresence>

        {/* Soft warm golden champagne top sheen */}
        <div
          className="pointer-events-none absolute inset-0 opacity-45"
          style={{
            background:
              'radial-gradient(circle at 50% 24%, rgba(255,248,232,0.58) 0%, rgba(255,248,232,0) 62%)',
          }}
        />

        {/* -------- TOP NAVIGATION BAR -------- */}
        <header className="relative z-40 mx-auto flex w-full max-w-7xl items-center justify-between px-5 pt-5 sm:px-10 sm:pt-7">
          {/* Brand Emblem (Circular cream medallion -> Home route) */}
          <Link
            to="/"
            aria-label="Macha's Coffee & Kitchen"
            className="flex h-12 w-12 items-center justify-center rounded-full bg-[#FAF6EE] p-1.5 shadow-md ring-2 ring-[#4A2E1B]/15 transition hover:scale-105 sm:h-14 sm:w-14"
          >
            <img
              src="/assets/logo.png"
              alt="Macha's Coffee & Kitchen"
              className="h-full w-full object-contain"
            />
          </Link>

          {/* Desktop Center Route Nav */}
          <nav
            aria-label="Primary navigation"
            className="hidden items-center gap-7 md:flex"
          >
            {APP_ROUTES.map((route) => (
              <NavLink
                key={route.to}
                to={route.to}
                end={route.to === '/'}
                className={({ isActive }) =>
                  `text-xs font-bold tracking-[0.14em] transition hover:text-[#2C1B10] hover:underline hover:underline-offset-8 ${
                    isActive ? 'text-[#2C1B10] underline underline-offset-8' : 'text-[#2C1B10]/75'
                  }`
                }
              >
                {route.label}
              </NavLink>
            ))}
          </nav>

          {/* Desktop CTA / Mobile Actions (Visit Pin + Hamburger Menu) */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setOrderDrink(activeDrink)}
              className="hidden cursor-pointer rounded-full bg-[#4A2E1B] px-6 py-2.5 text-xs font-bold tracking-[0.12em] text-[#FAF6EE] shadow-md shadow-[#4A2E1B]/18 transition hover:-translate-y-0.5 hover:bg-[#362012] active:translate-y-0 md:inline-flex"
            >
              VISIT US
            </button>

            <button
              type="button"
              onClick={() => setOrderDrink(activeDrink)}
              aria-label="Visit Macha's Coffee & Kitchen"
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-[#4A2E1B]/12 text-[#4A2E1B] backdrop-blur-sm transition hover:bg-[#4A2E1B]/20 md:hidden"
            >
              <MapPin className="h-5 w-5" />
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileMenuOpen}
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-[#4A2E1B]/12 text-[#4A2E1B] backdrop-blur-sm transition hover:bg-[#4A2E1B]/20 md:hidden"
            >
              <Menu className="h-5 w-5" />
            </button>
          </div>
        </header>

        {/* -------- MAIN CAROUSEL STAGE (no z-index here so center cup z-35 can sit ABOVE white arch z-25 while side cups z-18 sit BEHIND it) -------- */}
        <motion.div
          className="relative mx-auto flex w-full max-w-7xl flex-1 select-none items-end justify-center px-4 pt-2"
          onPanEnd={handlePanEnd}
        >
          {/* Giant Condensed Display Typography behind the cups (positioned high so >=50% stays clearly visible) */}
          <motion.div
            style={{ x: wordX }}
            className="pointer-events-none absolute inset-x-0 top-[37%] z-10 flex -translate-y-1/2 items-center justify-center overflow-hidden px-4 sm:top-[28%] lg:top-[26%]"
          >
            <AnimatePresence mode="wait">
              <motion.h1
                key={activeDrink.id}
                initial={{ opacity: 0, y: 26, scale: 0.94 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -26, scale: 1.04 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className={`font-display whitespace-nowrap text-center leading-[0.84] tracking-[0.02em] text-[#FAF6EE]/92 drop-shadow-[0_10px_24px_rgba(92,58,28,0.2)] ${
                  activeDrink.backdropWord.length > 7
                    ? 'text-[20vw] sm:text-[17vw] lg:text-[15.5rem]'
                    : 'text-[27vw] sm:text-[23vw] lg:text-[20rem]'
                }`}
              >
                {activeDrink.backdropWord}
              </motion.h1>
            </AnimatePresence>
          </motion.div>

          {/* Infinite Spring-Physics 3-Drink Carousel Belt (anchored to bottom so cups tuck into white arch) */}
          <div className="relative flex h-[340px] w-full items-end justify-center sm:h-[420px] lg:h-[490px]">
            <AnimatePresence initial={false}>
              {SLOTS.map((offset) => {
                const virtualKey = step + offset;
                const drink = DRINKS[wrapIndex(virtualKey, DRINKS.length)];
                const slot = getSlotProps(offset, drink);
                const isCenter = offset === 0;
                const isClickableSide = offset === -1 || offset === 1;

                return (
                  <motion.div
                    key={virtualKey}
                    initial={{
                      x: isMobile ? offset * 290 : offset * 480,
                      y: 220,
                      scale: 0.36,
                      opacity: 0,
                    }}
                    animate={{
                      x: slot.x,
                      y: slot.y,
                      scale: slot.scale,
                      opacity: slot.opacity,
                      rotate: slot.rotate,
                    }}
                    exit={{
                      x: offset < 0 ? -520 : 520,
                      y: 230,
                      scale: 0.32,
                      opacity: 0,
                    }}
                    transition={{
                      type: 'spring',
                      stiffness: 210,
                      damping: 26,
                      mass: 0.9,
                    }}
                    style={{ zIndex: slot.zIndex }}
                    onClick={() => {
                      if (offset === -1) goPrev();
                      if (offset === 1) goNext();
                    }}
                    className={`absolute bottom-0 flex items-end justify-center ${
                      isClickableSide ? 'cursor-pointer' : 'pointer-events-none'
                    }`}
                  >
                    <motion.img
                      src={drink.image}
                      alt={drink.name}
                      draggable={false}
                      animate={
                        isCenter
                          ? { y: [0, -6, 0] }
                          : { y: 0 }
                      }
                      transition={
                        isCenter
                          ? { duration: 4.2, repeat: Infinity, ease: 'easeInOut' }
                          : { duration: 0.3 }
                      }
                      whileHover={isClickableSide ? { scale: 1.06 } : undefined}
                      className={`h-[280px] w-[280px] object-contain sm:h-[350px] sm:w-[350px] lg:h-[400px] lg:w-[400px] ${
                        isCenter ? 'drink-shadow-active' : 'drink-shadow-side'
                      }`}
                    />
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>
        </motion.div>

        {/* -------- CURVED CONVEX WARM-CHAMPAGNE ARCH DIVIDER (z-25: sits IN FRONT of side cups z-18, BEHIND center cup z-35) -------- */}
        <div className="pointer-events-none relative z-[25] -mt-12 w-full leading-none sm:-mt-16 lg:-mt-20">
          <svg
            viewBox="0 0 1440 96"
            preserveAspectRatio="none"
            className="block h-12 w-full sm:h-16 lg:h-20"
            aria-hidden="true"
          >
            <path d="M0,96 Q720,0 1440,96 L1440,96 L0,96 Z" fill="#F6ECDA" />
          </svg>
        </div>
      </section>

      {/* ===================== WARM CHAMPAGNE GROUNDED FOOTER BAR ===================== */}
      <footer className="relative z-[25] w-full bg-[#F6ECDA] pb-7 pt-2 sm:pb-9 sm:pt-1">
        <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-6 px-6 sm:px-10 md:grid-cols-12 md:gap-4">
          {/* CENTER CTA + PROGRESS DOTS (Auto-animating — no Prev/Next buttons) */}
          <div className="order-1 flex flex-col items-center justify-center md:order-2 md:col-span-4">
            <button
              type="button"
              onClick={() => setOrderDrink(activeDrink)}
              className="inline-flex min-h-[46px] min-w-[164px] cursor-pointer items-center justify-center rounded-full bg-[#4A2E1B] px-8 py-3 text-xs font-extrabold tracking-[0.12em] text-[#FAF6EE] shadow-md shadow-[#4A2E1B]/20 transition hover:bg-[#362012] active:scale-95"
            >
              VISIT US
            </button>

            {/* Active drink indicator pills (padded 32px+ touch targets) */}
            <div className="mt-2 flex items-center gap-0.5">
              {DRINKS.map((drink, idx) => {
                const isCurrent = idx === activeIndex;
                return (
                  <button
                    key={drink.id}
                    type="button"
                    aria-label={`Select ${drink.name}`}
                    onClick={() => {
                      const diff = idx - activeIndex;
                      setStep((s) => s + diff);
                    }}
                    className="flex min-h-[32px] cursor-pointer items-center justify-center px-1.5"
                  >
                    <span
                      className={`block h-1.5 rounded-full transition-all duration-300 ${
                        isCurrent ? 'w-7 bg-[#4A2E1B]' : 'w-2 bg-[#4A2E1B]/25 hover:bg-[#4A2E1B]/45'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* LEFT DESCRIPTION (Centered below buttons on Mobile, Left-aligned on Desktop) */}
          <div className="order-2 md:order-1 md:col-span-4">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeDrink.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
                className="text-center md:text-left"
              >
                <div className="mb-1.5 flex items-center justify-center gap-2 md:justify-start">
                  <span
                    className="text-xs font-extrabold uppercase tracking-wider"
                    style={{ color: activeDrink.accentText }}
                  >
                    {activeDrink.name}
                  </span>
                  <span className="text-xs font-semibold text-[#4A2E1B]/40">·</span>
                  <span className="text-xs font-bold text-[#2C1B10]">₹{activeDrink.price}</span>
                </div>
                <p className="mx-auto max-w-sm text-[11px] font-semibold leading-relaxed tracking-[0.04em] text-[#2C1B10]/78 sm:text-xs md:mx-0">
                  {activeDrink.description}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* RIGHT STATS (Desktop only — matching the video's clean mobile layout) */}
          <div className="order-3 hidden items-center justify-end gap-7 md:col-span-4 md:flex lg:gap-9">
            <div className="flex flex-col items-start">
              <div className="flex items-center gap-1.5 text-[#4A2E1B]">
                <Star className="h-4 w-4 fill-[#8F5A34] text-[#8F5A34]" />
                <span className="text-lg font-extrabold leading-none">4.7</span>
              </div>
              <span className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-[#2C1B10]/55">
                Google Rated
              </span>
            </div>

            <div className="h-8 w-px bg-[#4A2E1B]/15" aria-hidden="true" />

            <div className="flex flex-col items-start">
              <div className="flex items-center gap-1.5 text-[#4A2E1B]">
                <Coffee className="h-4 w-4 text-[#8F5A34]" />
                <span className="text-lg font-extrabold leading-none">200+</span>
              </div>
              <span className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-[#2C1B10]/55">
                Daily Brews
              </span>
            </div>

            <div className="h-8 w-px bg-[#4A2E1B]/15" aria-hidden="true" />

            <div className="flex flex-col items-start">
              <div className="flex items-center gap-1.5 text-[#4A2E1B]">
                <Sparkles className="h-4 w-4 text-[#8F5A34]" />
                <span className="text-lg font-extrabold leading-none">100%</span>
              </div>
              <span className="mt-1 text-[10px] font-semibold uppercase tracking-wider text-[#2C1B10]/55">
                Fresh Roasted
              </span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );

  return (
    <>
      {/* Opening Walking-Cup Intro -> Bottom-Left Interactive 5% Discount Cup */}
      {!isPayPage && (
        <IntroMascotExperience
          onPhaseChange={(phase) => setIntroDone(phase === 'docked')}
        />
      )}

      <motion.main
        initial={{ opacity: 1 }}
        animate={{ opacity: 1 }}
        className="relative min-h-[100svh] w-full"
      >
      {/* Persistent Editorial Header on all inner routes except /pay */}
      {!isHome && !isPayPage && (
        <PageHeader
          onOpenVisitModal={() => setOrderDrink(activeDrink)}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
        />
      )}

      {/* Floating Top-Right 3-Bars Menu Trigger (replaces sticky nav bar once scrolled) */}
      <AnimatePresence>
        {!isPayPage && ((isHome && !heroInView) || (!isHome && scrolledPastHeader)) && !mobileMenuOpen && (
          <motion.button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open navigation menu"
            aria-expanded={mobileMenuOpen}
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.85, opacity: 0 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="fixed right-4 top-4 z-40 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-[#F6ECDA]/94 text-[#4A2E1B] shadow-lg shadow-[#2C1B10]/16 ring-1 ring-[#8F5A34]/25 backdrop-blur-md transition hover:scale-105 hover:bg-[#4A2E1B] hover:text-[#FAF3E6] active:scale-95 sm:right-6 sm:top-5 sm:h-12 sm:w-12"
          >
            <Menu className="h-5 w-5" />
          </motion.button>
        )}
      </AnimatePresence>

      {/* ===================== MULTI-PAGE ROUTES ===================== */}
      <motion.div
        initial={isPayPage ? false : { scale: 1.035, filter: 'blur(10px)' }}
        animate={
          isPayPage || introDone
            ? { scale: 1, filter: 'blur(0px)' }
            : { scale: 1.035, filter: 'blur(10px)' }
        }
        transition={{ duration: isPayPage ? 0 : 1.25, ease: [0.22, 1, 0.36, 1] }}
      >
        {!isHome && !isPayPage && <h1 className="sr-only">{routeSeo.h1}</h1>}
        <Routes>
        <Route
          path="/"
          element={
            <>
              {heroBlock}
              <Suspense fallback={null}>
                <KitchenAlbum onVisitClick={() => navigate('/visit')} />
                <SignatureDishes />
                <MenuSection />
                <AboutSection />
                <ReviewsSection />
                <CourtyardSection />
                <SpacesAndEventsSection />
                <InstagramReelsSection />
                <VisitFooter />
              </Suspense>
            </>
          }
        />
        <Route
          path="/album"
          element={
            <Suspense fallback={null}>
              <KitchenAlbum onVisitClick={() => navigate('/visit')} />
              <VisitFooter />
            </Suspense>
          }
        />
        <Route
          path="/about"
          element={
            <Suspense fallback={null}>
              <AboutSection />
              <VisitFooter />
            </Suspense>
          }
        />
        <Route
          path="/signatures"
          element={
            <Suspense fallback={null}>
              <SignatureDishes />
              <VisitFooter />
            </Suspense>
          }
        />
        <Route
          path="/menu"
          element={
            <Suspense fallback={null}>
              <MenuSection />
              <VisitFooter />
            </Suspense>
          }
        />
        <Route
          path="/reviews"
          element={
            <Suspense fallback={null}>
              <ReviewsSection />
              <VisitFooter />
            </Suspense>
          }
        />
        <Route
          path="/courtyard"
          element={
            <Suspense fallback={null}>
              <CourtyardSection />
              <SpacesAndEventsSection />
              <VisitFooter />
            </Suspense>
          }
        />
        <Route
          path="/booking"
          element={
            <Suspense fallback={null}>
              <SpacesAndEventsSection />
              <VisitFooter />
            </Suspense>
          }
        />
        <Route
          path="/reels"
          element={
            <Suspense fallback={null}>
              <InstagramReelsSection />
              <VisitFooter />
            </Suspense>
          }
        />
        <Route
          path="/visit"
          element={
            <Suspense fallback={null}>
              <VisitFooter />
            </Suspense>
          }
        />
        <Route
          path="/pay"
          element={
            <Suspense fallback={null}>
              <ReviewAndPayPage />
            </Suspense>
          }
        />
        <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </motion.div>

      {/* Navigation Drawer (Desktop & Mobile — opened via top-right 3-bars icon) */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-sm"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMobileMenuOpen(false)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Site navigation"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              onClick={(e) => e.stopPropagation()}
              className="flex h-full w-[82vw] max-w-xs flex-col justify-between bg-[#F6ECDA] p-6 text-[#2C1B10] shadow-2xl"
            >
              <div>
                <div className="flex items-center justify-between">
                  <Link
                    to="/"
                    onClick={() => setMobileMenuOpen(false)}
                    className="flex items-center gap-2.5"
                  >
                    <img
                      src="/assets/logo.png"
                      alt="Macha's Coffee & Kitchen"
                      className="h-10 w-10 rounded-full bg-white p-1 object-contain ring-1 ring-[#4A2E1B]/12"
                    />
                    <span className="font-serif-accent text-base font-semibold text-[#4A2E1B]">
                      Macha&apos;s
                    </span>
                  </Link>
                  <button
                    type="button"
                    onClick={() => setMobileMenuOpen(false)}
                    aria-label="Close navigation menu"
                    className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[#4A2E1B]/10 text-[#4A2E1B]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <nav className="mt-8 flex flex-col gap-1">
                  {APP_ROUTES.map((route) => (
                    <NavLink
                      key={route.to}
                      to={route.to}
                      end={route.to === '/'}
                      onClick={() => setMobileMenuOpen(false)}
                      className={({ isActive }) => {
                        const highlighted = isHome ? activeHomeRoute === route.to : isActive;
                        return `flex min-h-[48px] items-center rounded-xl px-3 text-sm font-bold tracking-[0.1em] transition ${
                          highlighted
                            ? 'bg-[#4A2E1B] text-[#FAF6EE]'
                            : 'text-[#2C1B10] hover:bg-[#EAE0D0] hover:text-[#4A2E1B]'
                        }`;
                      }}
                    >
                      {route.label}
                    </NavLink>
                  ))}
                </nav>
              </div>

              <Link
                to="/visit"
                onClick={() => setMobileMenuOpen(false)}
                className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#4A2E1B] px-6 py-3 text-xs font-extrabold tracking-[0.12em] text-[#FAF6EE] shadow-md transition hover:bg-[#362012]"
              >
                <MapPin className="h-4 w-4" />
                VISIT &amp; ENQUIRY
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Visit Macha's Quick Modal */}
      <Suspense fallback={null}>
        <OrderModal drink={orderDrink} onClose={() => setOrderDrink(null)} />
      </Suspense>

      {/* Sticky Bottom-Right WhatsApp, Phone & Instagram Dock (hidden on /pay for clean mobile checkout) */}
      {!isPayPage && <FloatingContactDock />}
      </motion.main>
    </>
  );
}
