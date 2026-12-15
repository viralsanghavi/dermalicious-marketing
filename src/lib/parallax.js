import { gsap, useMotionScope } from './gsap';

// Odd tiles rise and even tiles sink, about 24px each way across the section's pass through the
// viewport, so the grid floats apart and settles without leaving its frame. Desktop only; scrubbed, never pinned.
export function useAlternatingParallax(ref, distance = 24) {
  useMotionScope(ref, ({ desktop }) => {
    if (!desktop) return;
    gsap.utils.toArray(':scope > li').forEach((li, i) => {
      const d = i % 2 ? -1 : 1;
      gsap.fromTo(li, { y: distance * d }, { y: -distance * d, ease: 'none', scrollTrigger: { trigger: ref.current, start: 'top bottom', end: 'bottom top', scrub: 0.6 } });
    });
  }, { responsive: true });
}
