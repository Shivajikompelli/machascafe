import Lenis from 'lenis';
import { pinProgress } from './scroll-math';

type FrameSubscriber = (time: number) => void;

const subscribers = new Set<FrameSubscriber>();
let lenis: Lenis | null = null;

/** Start the single page-wide rAF loop once at app mount. Returns a stop function. */
export function startScroll(): () => void {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!reduced) {
    lenis = new Lenis({
      lerp: 0.09,
      smoothWheel: true,
      wheelMultiplier: 0.9,
    });
  }

  let raf = 0;
  const loop = (time: number) => {
    lenis?.raf(time);
    subscribers.forEach((fn) => fn(time));
    raf = requestAnimationFrame(loop);
  };
  raf = requestAnimationFrame(loop);

  return () => {
    cancelAnimationFrame(raf);
    lenis?.destroy();
    lenis = null;
  };
}

export function onFrame(fn: FrameSubscriber): () => void {
  subscribers.add(fn);
  return () => {
    subscribers.delete(fn);
  };
}

/**
 * Run render(p) for one pinned section, only while it is on screen
 * and only when its scroll progress actually moved.
 */
export function drive(
  section: HTMLElement,
  render: (p: number, rect: DOMRect, vh: number) => void,
): () => void {
  let last = -1;
  // Run once on mount so the initial resting state is painted immediately
  const initial = pinProgress(section);
  render(initial.p, initial.rect, initial.vh);
  last = initial.p;

  return onFrame(() => {
    const { p, rect, vh } = pinProgress(section);
    if (rect.bottom < -vh * 0.25 || rect.top > vh * 1.25) return;
    if (Math.abs(p - last) < 0.00005) return;
    last = p;
    render(p, rect, vh);
  });
}

/** Smooth in-page anchor glide through Lenis (falls back cleanly under reduced motion). */
export function scrollToTarget(hashOrY: string | number) {
  const target =
    typeof hashOrY === 'number' ? hashOrY : (document.querySelector(hashOrY) as HTMLElement | null);
  if (target == null) return;
  if (lenis) {
    lenis.scrollTo(target, { duration: 1.5 });
  } else if (typeof target === 'number') {
    window.scrollTo({ top: target });
  } else {
    target.scrollIntoView({ behavior: 'smooth' });
  }
}

/** Immediately reset scroll to top on route navigation. */
export function resetScrollTop() {
  if (lenis) {
    lenis.scrollTo(0, { immediate: true });
  }
  window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
}

/** Pause background scrolling while a modal or drawer is open. */
export function pauseScroll() {
  lenis?.stop();
  document.body.style.overflow = 'hidden';
}

/** Resume background scrolling when modals/drawers close. */
export function resumeScroll() {
  document.body.style.overflow = '';
  lenis?.start();
}
