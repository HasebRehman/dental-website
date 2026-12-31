import type Lenis from "lenis";

let lenis: Lenis | null = null;

/** SmoothScroll registers the page's Lenis instance here, so other components can scroll through it */
export function setSmoothScroller(instance: Lenis | null) {
  lenis = instance;
}

const easeInOut = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (-2 * t + 2) ** 3 / 2);

/**
 * Glides to an element, stopping below the fixed header (its scroll-margin-top).
 * The browser's own smooth scroll fights with Lenis, so this goes through Lenis.
 * Without Lenis (reduced motion) it moves there directly.
 */
export function glideTo(element: HTMLElement) {
  if (!lenis) {
    element.scrollIntoView();
    return;
  }
  // Lenis ignores a target it believes it has already reached, so sync it with the real position first
  lenis.resize();
  const margin = parseFloat(getComputedStyle(element).scrollMarginTop) || 0;
  lenis.scrollTo(element.getBoundingClientRect().top + window.scrollY - margin, { duration: 1.3, easing: easeInOut });
}
