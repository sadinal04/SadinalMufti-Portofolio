import type Lenis from "lenis";

/**
 * Shared, pin-aware section scrolling.
 *
 * Several sections are animated with GSAP ScrollTrigger pins / parallax (About is pinned,
 * Work is pinned with pinSpacing:false and translated). While pinned or transformed, the
 * browser's `scrollIntoView` reads the wrong position (or does nothing), which is why e.g.
 * "Work" didn't respond after reaching "Awards". Here we measure the element's untransformed
 * place in the document (via its pin-spacer when it has one) and scroll there with Lenis.
 */

let lenis: Lenis | null = null;

export function registerLenis(instance: Lenis | null) {
  lenis = instance;
}

/** Document-relative top of an element, ignoring CSS transforms on the element itself. */
function layoutTop(el: HTMLElement): number {
  let top = 0;
  let node: HTMLElement | null = el;
  while (node) {
    top += node.offsetTop;
    node = node.offsetParent as HTMLElement | null;
  }
  return top;
}

function maxScroll() {
  return Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
}

/** Resolve the scroll position (px) for a section selector like "#work". */
export function getSectionY(target: string): number | null {
  if (target === "#hero" || target === "#" || target === "") return 0;
  if (target === "#contact") return maxScroll();

  const el = document.querySelector<HTMLElement>(target);
  if (!el) return null;

  // If the section (or a wrapper) is pinned by ScrollTrigger, the pin-spacer keeps the
  // real in-flow position even while the section itself is position:fixed / transformed.
  const spacer = el.closest<HTMLElement>(".pin-spacer");
  const anchor = spacer ?? el;
  return Math.min(Math.max(0, layoutTop(anchor)), maxScroll());
}

export function scrollToSection(target: string, opts: { immediate?: boolean } = {}) {
  const y = getSectionY(target);
  if (y === null) return;

  if (lenis) {
    // Lenis caches the page height; after a route change it may still hold the old
    // (shorter) page's limit and would clamp the jump. Re-measure first.
    lenis.resize();
    const distance = Math.abs(window.scrollY - y);
    // Longer jumps get a bit more time, but never feel sluggish
    const duration = Math.min(2.2, Math.max(0.9, 0.8 + distance / 5000));
    lenis.scrollTo(y, {
      immediate: !!opts.immediate,
      duration,
      force: true, // works even if Lenis was paused (e.g. right after closing a modal)
      easing: (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2),
    });
  } else {
    window.scrollTo({ top: y, behavior: opts.immediate ? "auto" : "smooth" });
  }
}
