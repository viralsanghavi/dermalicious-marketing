import { useLayoutEffect } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';
import { useReducedMotion } from '../hooks/useReducedMotion';

// The one place GSAP is set up. Everything that moves with GSAP goes through useMotionScope,
// so reduced motion, the footer's Pause motion button and route changes all clean up the same way.
gsap.registerPlugin(ScrollTrigger, SplitText);
ScrollTrigger.config({ ignoreMobileResize: true }); // iOS Safari's address bar resizes the viewport while scrolling
document.fonts?.ready.then(() => ScrollTrigger.refresh());

export { gsap, ScrollTrigger, SplitText };

// The site's --ease-out (cubic-bezier(0.16, 1, 0.3, 1)) in GSAP terms.
export const EASE = 'expo.out';
// Parallax and other scroll-scrubbed work runs only where it is cheap and meaningful.
export const DESKTOP = '(min-width: 60rem) and (hover: hover) and (pointer: fine)';

// Runs fn after the first-visit intro loader (index.html) lifts, or now if there is none.
export function afterIntro(fn) {
  if (!window.__introOpen) { fn(); return () => {}; }
  addEventListener('introdone', fn, { once: true });
  return () => removeEventListener('introdone', fn);
}

/**
 * GSAP setup scoped to a ref. Selectors inside fn only match within scope.current.
 * Skipped entirely under reduced motion or Pause motion; toggling either reverts every tween and
 * ScrollTrigger, so content falls back to its plain, visible CSS state. Unmount (route change) reverts too.
 * responsive: re-run with { desktop } whenever the DESKTOP query flips.
 */
export function useMotionScope(scope, fn, { deps = [], responsive = false, enabled = true } = {}) {
  const reduced = useReducedMotion();
  useLayoutEffect(() => {
    if (reduced || !enabled || !scope.current) return undefined;
    const mm = gsap.matchMedia(scope);
    mm.add(responsive ? { desktop: DESKTOP, other: `not all and ${DESKTOP}` } : '(min-width: 0px)', (ctx) =>
      fn({ desktop: !!ctx.conditions?.desktop, ctx }));
    return () => mm.revert();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduced, enabled, ...deps]);
}
