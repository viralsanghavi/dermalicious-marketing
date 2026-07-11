---
name: kinetic-typography
description: Builds restrained animated text effects for the Dermalicious brand — soft word/line reveals in Alegreya Sans, not aggressive glitch/scramble effects. Use for hero headlines and section titles only.
---

# Kinetic Typography Skill

## When to use
Hero headlines, animated section titles — nothing else. This brand's motion is calm; don't apply kinetic type to nav, buttons, or body copy.

## Brand calibration
- Font: Alegreya Sans for any animated headline text (see `dermalicious-brand` skill).
- Effect type: word-by-word or line reveals only. No scramble/glitch/matrix effects — those read as tech/gaming, not clinic/beauty.
- Motion should feel like a calm unveiling, not a flashy entrance.

## Hard rules
1. Split text with SplitType or GSAP SplitText, not manual `<span>` wrapping in JSX (breaks on re-render / SSR hydration).
2. Always render the full, real text in the DOM first (for SEO/accessibility), then animate — never inject text via JS only.
3. Respect `prefers-reduced-motion`: fall back to a static, fully-visible headline.
4. Cap letter-stagger animations at ~40 characters — beyond that, animate by word instead of by character (perf + readability). Prefer word-level over letter-level by default for this brand — it reads calmer.
5. Never use kinetic type on body copy, treatment descriptions, or medical/pricing information — headlines and short callouts only.
6. Color of animated text stays `ink` (`#231F20`) — don't introduce accent colors mid-animation.

## Pattern: word-by-word reveal (calm easing)

```jsx
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import SplitType from 'split-type';

export function KineticHeadline({ children }) {
  const ref = useRef(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const split = new SplitType(ref.current, { types: 'words' });
    gsap.from(split.words, {
      y: '60%',
      opacity: 0,
      stagger: 0.06,
      duration: 0.8,
      ease: 'power2.out',
    });

    return () => split.revert();
  }, []);

  return <h1 className="font-alegreya" ref={ref}>{children}</h1>;
}
```

## Pattern: text mask reveal (CSS-only, cheapest option)

```css
.mask-reveal {
  overflow: hidden;
  font-family: 'Alegreya Sans', sans-serif;
}
.mask-reveal span {
  display: inline-block;
  transform: translateY(105%);
  animation: reveal 0.9s cubic-bezier(0.16, 1, 0.3, 1) forwards;
}
@keyframes reveal {
  to { transform: translateY(0); }
}
@media (prefers-reduced-motion: reduce) {
  .mask-reveal span { animation: none; transform: none; }
}
```