import { gsap, useMotionScope, EASE } from './gsap';

// A faint ring spreads from the pointer when it enters a target, like a droplet on skin. Desktop only.
// One span per enter, removed on complete; cleanup removes the listener and any live rings.
export function useRipple(ref, selector) {
  useMotionScope(ref, ({ desktop }) => {
    if (!desktop) return;
    const root = ref.current;
    const rings = new Set();
    const onEnter = (e) => {
      const target = e.target;
      if (e.pointerType !== 'mouse' || !target.matches?.(selector)) return;
      const box = target.getBoundingClientRect();
      const ring = document.createElement('span');
      ring.className = 'ripple';
      ring.style.inset = `${e.clientY - box.y}px auto auto ${e.clientX - box.x}px`;
      target.appendChild(ring);
      rings.add(ring);
      gsap.fromTo(ring, { xPercent: -50, yPercent: -50, scale: 0.15, opacity: 0.7 }, {
        scale: 1.8, duration: 0.8, ease: EASE,
        onComplete: () => { rings.delete(ring); ring.remove(); },
      });
      // Opacity gets its own gentler ease so the ring stays visible for the whole 0.8s; both end together.
      gsap.to(ring, { opacity: 0, duration: 0.8, ease: 'sine.in' });
    };
    root.addEventListener('pointerenter', onEnter, true);
    return () => {
      root.removeEventListener('pointerenter', onEnter, true);
      rings.forEach((r) => { gsap.killTweensOf(r); r.remove(); });
      rings.clear();
    };
  }, { responsive: true });
}
