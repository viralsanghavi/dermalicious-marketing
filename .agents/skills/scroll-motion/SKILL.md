---
name: scroll-motion
description: Implements scroll-triggered animations, parallax, and stagger reveals in React using GSAP ScrollTrigger or Framer Motion, calibrated for the Dermalicious clinic brand (subtle, calm motion — not flashy). Use when building hero sections, product/treatment reveals, or scroll-linked motion.
---

# Scroll Motion Skill

## When to use
Hero reveals, treatment/product card stagger-ins, the dot-motif as a subtle background element, scroll-pinned sections.

## Brand calibration
This is a clinic brand, not a streetwear/gaming brand — motion should read as **calm and premium**, not high-energy.
- Durations: 0.6–0.9s, never faster than 0.4s for reveals.
- Easing: soft eases only (`power2.out`, `power1.out`) — no bounce, no elastic, no overshoot.
- Distance: small travel (20–40px), not dramatic slides.
- Stagger gaps: 0.06–0.1s, gentle not snappy.

## Hard rules
1. Animate only `transform` and `opacity`. Never animate `top`, `left`, `width`, `height`, or anything that triggers layout/reflow.
2. Every scroll animation needs a `prefers-reduced-motion` fallback — skip the animation or reduce it to a simple fade.
3. Kill GSAP ScrollTrigger instances and Framer Motion listeners on unmount. No orphaned listeners.
4. Use `will-change` sparingly — only on the element actively animating, remove after.
5. Prefer IntersectionObserver-based triggers over scroll-event listeners for reveal animations (cheaper).
6. Before/after or treatment-result imagery should fade in calmly (no zoom/slide gimmicks) — this content is sensitive, keep it dignified.

## Pattern: GSAP + React hook (calm reveal)

```jsx
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function useScrollReveal(ref, options = {}) {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const ctx = gsap.context(() => {
      gsap.from(ref.current, {
        y: 28,
        opacity: 0,
        duration: 0.8,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 85%',
          toggleActions: 'play none none reverse',
          ...options,
        },
      });
    }, ref);

    return () => ctx.revert();
  }, [ref, options]);
}
```

## Pattern: stagger reveal for treatment/product grids

```jsx
gsap.from('.treatment-card', {
  y: 24,
  opacity: 0,
  stagger: 0.08,
  duration: 0.7,
  ease: 'power2.out',
  scrollTrigger: { trigger: '.treatment-grid', start: 'top 80%' },
});
```

## Pattern: dot-motif ambient background (brand motif, used subtly)

```jsx
// Low-opacity taupe dot cluster drifting slowly in a hero background.
// Keep opacity 0.05–0.1, movement subtle (translate a few px over several seconds).
gsap.to('.dot-motif-bg', {
  y: 12,
  duration: 6,
  repeat: -1,
  yoyo: true,
  ease: 'sine.inOut',
});
```

## Before merging
Run the `perf-budget-guard` skill to confirm the animation didn't blow the JS bundle budget.