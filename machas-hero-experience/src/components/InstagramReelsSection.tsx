import React, { useCallback, useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, PanInfo } from 'framer-motion';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Heart,
  Maximize2,
  MessageCircle,
  Play,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import {
  MACHAS_INSTAGRAM_HANDLE,
  MACHAS_INSTAGRAM_URL,
  ReelItem,
  TOP_REELS,
} from '../data/reels';
import { MACHAS_WHATSAPP } from '../data/drinks';
import { pauseScroll, resumeScroll } from '../lib/scroll-engine';

const InstagramGlyph: React.FC<{ className?: string }> = ({ className = 'h-4 w-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
);

const buildWhatsAppLink = (reel: ReelItem) =>
  `https://wa.me/${MACHAS_WHATSAPP}?text=${encodeURIComponent(
    `Hi Macha's Coffee & Kitchen! Saw your "${reel.title}" reel on the website — I'd love to try it!`,
  )}`;

interface ReelCardProps {
  reel: ReelItem;
  index: number;
  isActive: boolean;
  sectionInView: boolean;
  muted: boolean;
  liked: boolean;
  onActivate: () => void;
  onToggleMute: () => void;
  onToggleLike: () => void;
  onExpand: () => void;
}

const PhoneReelCard: React.FC<ReelCardProps> = ({
  reel,
  index,
  isActive,
  sectionInView,
  muted,
  liked,
  onActivate,
  onToggleMute,
  onToggleLike,
  onExpand,
}) => {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const lastTapRef = useRef<number>(0);
  const tapTimerRef = useRef<number | null>(null);

  const [progress, setProgress] = useState(0);
  const [heartBurst, setHeartBurst] = useState(false);
  const [soundToast, setSoundToast] = useState<'muted' | 'unmuted' | null>(null);

  const shouldPlay = isActive && sectionInView;

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (shouldPlay) {
      video.play().catch(() => {
        // Autoplay may be blocked until user interaction
      });
    } else {
      video.pause();
    }
  }, [shouldPlay]);

  useEffect(() => {
    return () => {
      if (tapTimerRef.current) window.clearTimeout(tapTimerRef.current);
    };
  }, []);

  const triggerHeartBurst = () => {
    setHeartBurst(true);
    window.setTimeout(() => setHeartBurst(false), 650);
  };

  const triggerSoundToast = (nextMuted: boolean) => {
    setSoundToast(nextMuted ? 'muted' : 'unmuted');
    window.setTimeout(() => setSoundToast(null), 700);
  };

  // Single tap on inactive card -> focus/play it.
  // Single tap on active card -> toggle sound (Instagram-style).
  // Double tap on active card -> like + heart burst!
  const handleCardClick = () => {
    if (!isActive) {
      onActivate();
      return;
    }

    const now = Date.now();
    if (now - lastTapRef.current < 280) {
      if (tapTimerRef.current) {
        window.clearTimeout(tapTimerRef.current);
        tapTimerRef.current = null;
      }
      lastTapRef.current = 0;
      triggerHeartBurst();
      if (!liked) onToggleLike();
      return;
    }

    lastTapRef.current = now;
    tapTimerRef.current = window.setTimeout(() => {
      const nextMuted = !muted;
      onToggleMute();
      triggerSoundToast(nextMuted);
      tapTimerRef.current = null;
    }, 280);
  };

  const handleLikeButton = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!liked) triggerHeartBurst();
    onToggleLike();
  };

  return (
    <motion.article
      data-reel-index={index}
      onClick={handleCardClick}
      animate={{
        scale: isActive ? 1 : 0.93,
        opacity: isActive ? 1 : 0.78,
      }}
      transition={{ type: 'spring', stiffness: 260, damping: 26 }}
      className={`group relative aspect-[9/16] w-[78vw] max-w-[296px] shrink-0 snap-center cursor-pointer select-none overflow-hidden rounded-[30px] bg-[#1E130B] p-[4px] shadow-[0_22px_46px_-18px_rgba(44,27,16,0.45)] ring-1 transition-shadow sm:w-[285px] sm:rounded-[32px] sm:p-[5px] ${
        isActive ? 'ring-[#DEC69E]/80' : 'ring-[#4A2E1B]/25'
      }`}
    >
      {/* Inner phone screen */}
      <div className="relative h-full w-full overflow-hidden rounded-[26px] bg-[#1A110A] sm:rounded-[27px]">
        {/* Top Instagram-style progress bar */}
        <div className="pointer-events-none absolute inset-x-3 top-2.5 z-20 h-[2.5px] overflow-hidden rounded-full bg-white/25">
          <div
            className="h-full rounded-full bg-[#FAF3E6] transition-[width] duration-150"
            style={{ width: `${isActive ? progress : 0}%` }}
          />
        </div>

        {/* Video */}
        <video
          ref={videoRef}
          src={reel.video}
          poster={reel.poster}
          muted={muted}
          loop
          playsInline
          preload={isActive ? 'metadata' : 'none'}
          onTimeUpdate={(e) => {
            const v = e.currentTarget;
            if (v.duration > 0) setProgress((v.currentTime / v.duration) * 100);
          }}
          className="h-full w-full object-cover transition-transform duration-500 sm:group-hover:scale-[1.03]"
        />

        {/* Top & bottom readability gradients */}
        <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/65 via-black/25 to-transparent" />
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-black/90 via-black/50 to-transparent" />

        {/* Top header bar: category + audio + fullscreen (40px+ mobile touch targets) */}
        <div className="absolute inset-x-3 top-5 z-20 flex items-center justify-between gap-2">
          <span className="font-mono-readout rounded-full bg-black/45 px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.14em] text-[#FAF3E6] ring-1 ring-white/15 backdrop-blur-md">
            {reel.category}
          </span>

          <div className="flex items-center gap-1.5">
            {isActive && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  const nextMuted = !muted;
                  onToggleMute();
                  triggerSoundToast(nextMuted);
                }}
                aria-label={muted ? 'Unmute reel' : 'Mute reel'}
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-black/45 text-[#FAF3E6] ring-1 ring-white/20 backdrop-blur-md transition active:scale-90 sm:h-8 sm:w-8 sm:hover:bg-black/70"
              >
                {muted ? <VolumeX className="h-4 w-4 sm:h-3.5 sm:w-3.5" /> : <Volume2 className="h-4 w-4 sm:h-3.5 sm:w-3.5" />}
              </button>
            )}
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onActivate();
                onExpand();
              }}
              aria-label={`Open ${reel.title} in fullscreen`}
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-black/45 text-[#FAF3E6] ring-1 ring-white/20 backdrop-blur-md transition active:scale-90 sm:h-8 sm:w-8 sm:hover:bg-black/70"
            >
              <Maximize2 className="h-4 w-4 sm:h-3.5 sm:w-3.5" />
            </button>
          </div>
        </div>

        {/* Center play badge when paused / inactive */}
        {!isActive && (
          <div className="pointer-events-none absolute inset-0 z-10 flex items-center justify-center">
            <span className="flex h-12 w-12 items-center justify-center rounded-full bg-[#FAF3E6]/92 text-[#2C1B10] shadow-lg backdrop-blur-sm transition group-hover:scale-110">
              <Play className="ml-0.5 h-5 w-5 fill-[#2C1B10]" />
            </span>
          </div>
        )}

        {/* Brief Sound On/Off Center Toast on Tap */}
        <AnimatePresence>
          {soundToast && (
            <motion.div
              initial={{ scale: 0.7, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center"
            >
              <span className="flex h-14 w-14 items-center justify-center rounded-full bg-black/60 text-[#FAF3E6] ring-1 ring-white/25 backdrop-blur-md">
                {soundToast === 'muted' ? (
                  <VolumeX className="h-6 w-6" />
                ) : (
                  <Volume2 className="h-6 w-6" />
                )}
              </span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Heart burst feedback (double-tap or heart button) */}
        <AnimatePresence>
          {heartBurst && (
            <motion.div
              initial={{ scale: 0.4, opacity: 0 }}
              animate={{ scale: 1.2, opacity: 1 }}
              exit={{ scale: 1.6, opacity: 0 }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center"
            >
              <Heart className="h-16 w-16 fill-[#FF4D6D] text-[#FF4D6D] drop-shadow-[0_8px_20px_rgba(0,0,0,0.45)]" />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Bottom overlay: Dish tag + Like + WhatsApp order */}
        <div className="absolute inset-x-3 bottom-3 z-20">
          <div className="mb-2.5 flex items-end justify-between gap-2">
            <div className="min-w-0">
              <p className="font-mono-readout text-[10px] font-semibold uppercase tracking-[0.12em] text-[#DEC69E]">
                {MACHAS_INSTAGRAM_HANDLE}
              </p>
              <h3 className="mt-0.5 truncate text-sm font-bold text-[#FAF3E6]">{reel.title}</h3>
              <p className="mt-0.5 line-clamp-2 text-[11px] leading-snug text-[#FAF3E6]/80">
                {reel.caption}
              </p>
            </div>

            {/* Interactive Like Pill (comfortable 44px touch target) */}
            <button
              type="button"
              onClick={handleLikeButton}
              aria-label={liked ? 'Unlike reel' : 'Like reel'}
              className="flex min-h-[48px] min-w-[44px] shrink-0 cursor-pointer flex-col items-center justify-center gap-0.5 rounded-2xl bg-black/45 px-2.5 py-1.5 text-[#FAF3E6] ring-1 ring-white/15 backdrop-blur-md transition active:scale-90 sm:hover:bg-black/65"
            >
              <Heart
                className={`h-4 w-4 transition ${
                  liked ? 'fill-[#FF4D6D] text-[#FF4D6D]' : 'text-[#FAF3E6]'
                }`}
              />
              <span className="font-mono-readout text-[10px] font-semibold">
                {reel.baseLikes + (liked ? 1 : 0)}
              </span>
            </button>
          </div>

          {/* Floating Dish Tag Bar */}
          <div className="flex items-center justify-between gap-2 rounded-2xl bg-[#FAF3E6]/95 px-3 py-2 text-[#2C1B10] shadow-md backdrop-blur-md">
            <div className="min-w-0">
              <p className="truncate text-[11px] font-bold leading-tight text-[#2C1B10]">
                {reel.dishName}
              </p>
              <p className="font-mono-readout text-[10px] font-semibold text-[#8F5A34]">
                ₹{reel.price} · In-Café
              </p>
            </div>
            <a
              href={buildWhatsAppLink(reel)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={(e) => e.stopPropagation()}
              className="inline-flex min-h-[34px] shrink-0 items-center gap-1 rounded-full bg-[#4A2E1B] px-3.5 py-1.5 text-[10px] font-bold tracking-[0.08em] text-[#FAF3E6] transition active:scale-95 hover:bg-[#362012]"
            >
              <MessageCircle className="h-3 w-3" />
              TRY THIS
            </a>
          </div>
        </div>
      </div>
    </motion.article>
  );
};

export const InstagramReelsSection: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);

  const [sectionInView, setSectionInView] = useState(false);
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [muted, setMuted] = useState(true);
  const [likedIds, setLikedIds] = useState<Record<string, boolean>>({});
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  // Only play active reel while section is visible in viewport
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setSectionInView(entry.isIntersecting),
      { threshold: 0.2 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Auto-activate whichever reel card snaps into the center when swiping on mobile
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    const cards = Array.from(track.children) as HTMLElement[];
    if (cards.length === 0) return;

    const io = new IntersectionObserver(
      (entries) => {
        const best = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (!best) return;
        const rawIdx = best.target.getAttribute('data-reel-index');
        if (rawIdx !== null) {
          setActiveIndex(Number(rawIdx));
        } else if (best.target.getAttribute('data-view-more') === 'true') {
          // Pause videos when user swipes onto the final "View More" card
          setActiveIndex(-1);
        }
      },
      { root: track, threshold: [0.55, 0.75] },
    );

    cards.forEach((card) => io.observe(card));
    return () => io.disconnect();
  }, []);

  // Lock background scroll & keyboard controls while fullscreen lightbox is open
  useEffect(() => {
    if (lightboxIndex === null) return;
    pauseScroll();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight')
        setLightboxIndex((i) => (i === null ? null : (i + 1) % TOP_REELS.length));
      if (e.key === 'ArrowLeft')
        setLightboxIndex((i) =>
          i === null ? null : (i - 1 + TOP_REELS.length) % TOP_REELS.length,
        );
    };
    window.addEventListener('keydown', onKey);
    return () => {
      resumeScroll();
      window.removeEventListener('keydown', onKey);
    };
  }, [lightboxIndex]);

  const scrollToCard = useCallback((index: number) => {
    const clamped = Math.max(0, Math.min(TOP_REELS.length - 1, index));
    setActiveIndex(clamped);
    const track = trackRef.current;
    const card = track?.children[clamped] as HTMLElement | undefined;
    if (track && card) {
      const targetLeft = card.offsetLeft - (track.clientWidth - card.clientWidth) / 2;
      track.scrollTo({ left: Math.max(0, targetLeft), behavior: 'smooth' });
    }
  }, []);

  const toggleLike = (id: string) => {
    setLikedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  // Swipe left/right to switch reels or swipe down to close in mobile fullscreen lightbox
  const handleLightboxPanEnd = (
    _: MouseEvent | TouchEvent | PointerEvent,
    info: PanInfo,
  ) => {
    if (lightboxIndex === null) return;
    if (info.offset.y > 90 && Math.abs(info.offset.y) > Math.abs(info.offset.x)) {
      setLightboxIndex(null);
      return;
    }
    if (info.offset.x < -55 || info.velocity.x < -300) {
      setLightboxIndex((lightboxIndex + 1) % TOP_REELS.length);
    } else if (info.offset.x > 55 || info.velocity.x > 300) {
      setLightboxIndex((lightboxIndex - 1 + TOP_REELS.length) % TOP_REELS.length);
    }
  };

  const lightboxReel = lightboxIndex !== null ? TOP_REELS[lightboxIndex] : null;
  const displayIndex = activeIndex >= 0 ? activeIndex : TOP_REELS.length - 1;

  return (
    <section
      ref={sectionRef}
      id="reels"
      aria-labelledby="reels-heading"
      className="relative overflow-hidden border-t border-[#8F5A34]/18 bg-[#F6ECDA] py-12 text-[#2C1B10] sm:py-16 md:py-24"
    >
      {/* Subtle warm radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          background:
            'radial-gradient(ellipse 70% 50% at 50% 18%, rgba(222,198,158,0.55) 0%, rgba(246,236,218,0) 72%)',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-5 sm:px-10">
        {/* Header Row */}
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-[#FAF3E6] px-3.5 py-1.5 text-[11px] font-semibold tracking-wider text-[#4A2E1B] ring-1 ring-[#8F5A34]/22">
              <InstagramGlyph className="h-3.5 w-3.5 text-[#8F5A34]" />
              <span className="font-mono-readout uppercase tracking-[0.14em]">
                {MACHAS_INSTAGRAM_HANDLE}
              </span>
            </div>

            <h2
              id="reels-heading"
              className="mt-3.5 text-[clamp(1.85rem,4.4vw,3.5rem)] font-bold leading-[1.04] tracking-[-0.03em] text-[#2C1B10]"
            >
              Fresh pours &amp; sizzling plates,{' '}
              <em className="font-serif-accent font-medium italic text-[#8F5A34]">in motion.</em>
            </h2>

            <p className="mt-2.5 max-w-xl text-xs leading-relaxed text-[#2C1B10]/75 sm:text-sm">
              Swipe to preview · Tap a reel for sound · Double-tap to like.
            </p>
          </div>

          {/* Desktop Carousel Arrows + Follow Button (hidden on mobile to keep top compact) */}
          <div className="hidden items-center gap-2.5 sm:flex">
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => scrollToCard(displayIndex - 1)}
                disabled={displayIndex === 0}
                aria-label="Previous reel"
                className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#4A2E1B]/25 bg-[#FAF3E6] text-[#4A2E1B] transition hover:bg-[#4A2E1B] hover:text-[#FAF3E6] disabled:cursor-not-allowed disabled:opacity-35"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollToCard(displayIndex + 1)}
                disabled={displayIndex === TOP_REELS.length - 1}
                aria-label="Next reel"
                className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-[#4A2E1B]/25 bg-[#FAF3E6] text-[#4A2E1B] transition hover:bg-[#4A2E1B] hover:text-[#FAF3E6] disabled:cursor-not-allowed disabled:opacity-35"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>

            <a
              href={MACHAS_INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[#4A2E1B] px-5 py-2.5 text-xs font-extrabold tracking-[0.11em] text-[#FAF3E6] shadow-md shadow-[#4A2E1B]/20 transition hover:bg-[#362012] active:scale-95"
            >
              <InstagramGlyph className="h-4 w-4" />
              FOLLOW {MACHAS_INSTAGRAM_HANDLE.toUpperCase()}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </div>

        {/* Horizontal Phone-Frame Reels Carousel (centered snap on mobile with neighbor peek) */}
        <div
          ref={trackRef}
          className="no-scrollbar -mx-5 mt-6 flex snap-x snap-mandatory items-center gap-3.5 overflow-x-auto px-[11vw] pb-3 pt-2 sm:-mx-10 sm:mt-9 sm:gap-5 sm:px-10 sm:pb-4"
        >
          {TOP_REELS.map((reel, idx) => (
            <PhoneReelCard
              key={reel.id}
              reel={reel}
              index={idx}
              isActive={idx === activeIndex && lightboxIndex === null}
              sectionInView={sectionInView}
              muted={muted}
              liked={Boolean(likedIds[reel.id])}
              onActivate={() => scrollToCard(idx)}
              onToggleMute={() => setMuted((m) => !m)}
              onToggleLike={() => toggleLike(reel.id)}
              onExpand={() => setLightboxIndex(idx)}
            />
          ))}

          {/* Final "View More on Instagram" Phone Card */}
          <a
            data-view-more="true"
            href={MACHAS_INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="group relative flex aspect-[9/16] w-[78vw] max-w-[296px] shrink-0 snap-center flex-col items-center justify-between overflow-hidden rounded-[30px] bg-[#2F1D11] p-6 text-center text-[#FAF3E6] shadow-[0_22px_46px_-18px_rgba(44,27,16,0.45)] ring-1 ring-[#DEC69E]/35 transition sm:w-[285px] sm:rounded-[32px] sm:hover:-translate-y-1"
            style={{
              backgroundImage:
                'radial-gradient(circle at 50% 24%, rgba(222,198,158,0.22) 0%, rgba(47,29,17,0) 68%)',
            }}
          >
            <span className="font-mono-readout rounded-full bg-[#FAF3E6]/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.15em] text-[#DEC69E] ring-1 ring-[#DEC69E]/25">
              More on Instagram
            </span>

            <div className="flex flex-col items-center">
              <div className="flex h-16 w-16 items-center justify-center rounded-full bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] p-[2.5px] shadow-lg transition group-hover:scale-105">
                <div className="flex h-full w-full items-center justify-center rounded-full bg-[#2F1D11]">
                  <InstagramGlyph className="h-7 w-7 text-[#FAF3E6]" />
                </div>
              </div>

              <h3 className="font-serif-accent mt-5 text-2xl font-semibold leading-tight text-[#FAF3E6]">
                See all our reels &amp; daily specials
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-[#FAF3E6]/72">
                Behind-the-bar pours, chef specials &amp; weekend courtyard vibes on{' '}
                <span className="font-semibold text-[#DEC69E]">{MACHAS_INSTAGRAM_HANDLE}</span>.
              </p>
            </div>

            <span className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full bg-[#DEC69E] px-5 py-3 text-xs font-extrabold tracking-[0.12em] text-[#2C1B10] transition group-hover:bg-[#FAF3E6]">
              VIEW MORE REELS
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </a>
        </div>

        {/* Bottom Controls: Mobile Thumb-Friendly Arrows + Dots + Full-Width View More CTA */}
        <div className="mt-4 flex flex-col items-center justify-between gap-4 sm:mt-6 sm:flex-row">
          <div className="flex items-center gap-3">
            {/* Mobile-only compact Prev arrow */}
            <button
              type="button"
              onClick={() => scrollToCard(displayIndex - 1)}
              disabled={displayIndex === 0}
              aria-label="Previous reel"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#4A2E1B]/22 bg-[#FAF3E6] text-[#4A2E1B] transition active:scale-90 disabled:opacity-35 sm:hidden"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-1">
              {TOP_REELS.map((reel, idx) => (
                <button
                  key={reel.id}
                  type="button"
                  onClick={() => scrollToCard(idx)}
                  aria-label={`Play ${reel.title}`}
                  className="flex h-8 cursor-pointer items-center px-1"
                >
                  <span
                    className={`block h-1.5 rounded-full transition-all duration-300 ${
                      idx === activeIndex
                        ? 'w-7 bg-[#4A2E1B]'
                        : 'w-2 bg-[#4A2E1B]/25 hover:bg-[#4A2E1B]/45'
                    }`}
                  />
                </button>
              ))}
            </div>

            {/* Mobile-only compact Next arrow */}
            <button
              type="button"
              onClick={() => scrollToCard(displayIndex + 1)}
              disabled={displayIndex === TOP_REELS.length - 1}
              aria-label="Next reel"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[#4A2E1B]/22 bg-[#FAF3E6] text-[#4A2E1B] transition active:scale-90 disabled:opacity-35 sm:hidden"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          <a
            href={MACHAS_INSTAGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#4A2E1B] px-5 py-3 text-xs font-extrabold tracking-[0.11em] text-[#FAF3E6] shadow-md shadow-[#4A2E1B]/18 transition active:scale-[0.98] sm:min-h-[42px] sm:w-auto sm:border sm:border-[#4A2E1B]/30 sm:bg-[#FAF3E6] sm:py-2.5 sm:font-bold sm:text-[#4A2E1B] sm:shadow-none sm:hover:border-[#4A2E1B] sm:hover:bg-[#4A2E1B] sm:hover:text-[#FAF3E6]"
          >
            <InstagramGlyph className="h-4 w-4" />
            VIEW MORE ON INSTAGRAM
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      {/* Fullscreen Reel Lightbox (full-bleed & swipeable on mobile, phone-framed on desktop) */}
      <AnimatePresence>
        {lightboxReel && lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md sm:p-4"
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label={lightboxReel.title}
              initial={{ scale: 0.94, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.94, opacity: 0 }}
              transition={{ type: 'spring', stiffness: 300, damping: 28 }}
              onPanEnd={handleLightboxPanEnd}
              onClick={(e) => e.stopPropagation()}
              className="relative flex h-[100dvh] w-full overflow-hidden bg-[#160E08] shadow-2xl sm:aspect-[9/16] sm:h-auto sm:max-h-[88svh] sm:max-w-[390px] sm:rounded-[32px] sm:ring-1 sm:ring-[#DEC69E]/35"
            >
              <video
                key={lightboxReel.id}
                src={lightboxReel.video}
                poster={lightboxReel.poster}
                autoPlay
                loop
                playsInline
                muted={muted}
                onClick={() => setMuted((m) => !m)}
                className="h-full w-full object-cover"
              />

              <div className="pointer-events-none absolute inset-x-0 top-0 h-28 bg-gradient-to-b from-black/75 to-transparent" />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-48 bg-gradient-to-t from-black/92 via-black/50 to-transparent" />

              {/* Top Controls */}
              <div className="absolute inset-x-4 top-4 z-20 flex items-center justify-between pt-[env(safe-area-inset-top)]">
                <span className="font-mono-readout rounded-full bg-black/50 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#FAF3E6] backdrop-blur-md">
                  {lightboxIndex + 1} / {TOP_REELS.length} · {lightboxReel.category}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => setMuted((m) => !m)}
                    aria-label={muted ? 'Unmute reel' : 'Mute reel'}
                    className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-md active:scale-90 hover:bg-black/75"
                  >
                    {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                  </button>
                  <button
                    type="button"
                    onClick={() => setLightboxIndex(null)}
                    aria-label="Close reel"
                    className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-black/55 text-white backdrop-blur-md active:scale-90 hover:bg-black/75"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
              </div>

              {/* Left/Right Navigation */}
              <button
                type="button"
                onClick={() =>
                  setLightboxIndex((lightboxIndex - 1 + TOP_REELS.length) % TOP_REELS.length)
                }
                aria-label="Previous reel"
                className="absolute left-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-md active:scale-90 hover:bg-black/75"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => setLightboxIndex((lightboxIndex + 1) % TOP_REELS.length)}
                aria-label="Next reel"
                className="absolute right-3 top-1/2 z-20 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-black/45 text-white backdrop-blur-md active:scale-90 hover:bg-black/75"
              >
                <ChevronRight className="h-5 w-5" />
              </button>

              {/* Bottom Info */}
              <div className="absolute inset-x-4 bottom-5 z-20 pb-[env(safe-area-inset-bottom)]">
                <div className="flex items-end justify-between gap-3">
                  <div>
                    <h3 className="text-base font-bold text-[#FAF3E6]">{lightboxReel.title}</h3>
                    <p className="mt-1 text-xs text-[#FAF3E6]/82">{lightboxReel.caption}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => toggleLike(lightboxReel.id)}
                    aria-label={likedIds[lightboxReel.id] ? 'Unlike reel' : 'Like reel'}
                    className="flex min-h-[48px] min-w-[44px] shrink-0 cursor-pointer flex-col items-center justify-center gap-0.5 rounded-2xl bg-black/50 px-2.5 py-1.5 text-white ring-1 ring-white/20 backdrop-blur-md active:scale-90"
                  >
                    <Heart
                      className={`h-4 w-4 ${
                        likedIds[lightboxReel.id]
                          ? 'fill-[#FF4D6D] text-[#FF4D6D]'
                          : 'text-white'
                      }`}
                    />
                    <span className="font-mono-readout text-[10px]">
                      {lightboxReel.baseLikes + (likedIds[lightboxReel.id] ? 1 : 0)}
                    </span>
                  </button>
                </div>

                <div className="mt-3.5 flex items-center gap-2">
                  <a
                    href={buildWhatsAppLink(lightboxReel)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[46px] flex-1 items-center justify-center gap-1.5 rounded-full bg-[#FAF3E6] px-4 py-2.5 text-xs font-extrabold tracking-[0.08em] text-[#2C1B10] transition active:scale-[0.98] hover:bg-[#DEC69E]"
                  >
                    <MessageCircle className="h-4 w-4" />
                    TRY THIS · ₹{lightboxReel.price}
                  </a>
                  <a
                    href={MACHAS_INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[46px] items-center gap-1.5 rounded-full bg-white/15 px-4 py-2.5 text-xs font-bold text-white ring-1 ring-white/25 backdrop-blur-md transition active:scale-95 hover:bg-white/25"
                  >
                    <InstagramGlyph className="h-4 w-4" />
                    Instagram
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
