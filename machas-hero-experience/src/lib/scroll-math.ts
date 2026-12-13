export const clamp = (v: number, min = 0, max = 1): number =>
  Math.min(max, Math.max(min, v));

export const lerp = (a: number, b: number, t: number): number => a + (b - a) * t;

/** Where v sits between a and b, clamped to 0–1. */
export const range = (v: number, a: number, b: number): number =>
  clamp((v - a) / (b - a));

export const smoothstep = (t: number): number => t * t * (3 - 2 * t);

export const easeOutCubic = (t: number): number => 1 - (1 - t) ** 3;

/**
 * Progress through a tall section whose child is position: sticky.
 * 0 when the section's top meets the viewport top, 1 when the pinned child is about to unpin.
 */
export function pinProgress(el: HTMLElement) {
  const rect = el.getBoundingClientRect();
  const vh = window.innerHeight;
  return { p: clamp(-rect.top / Math.max(1, rect.height - vh)), rect, vh };
}
