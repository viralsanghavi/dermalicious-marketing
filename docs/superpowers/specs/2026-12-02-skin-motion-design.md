# Skin-themed motion: design and rules

## Why
Subtle motion that says "skin, and what the treatments do for it", calm and premium, never flashy.
Picked from four ideas: 1 hero light sweep, 2 texture-to-smooth cards, 3 droplet ripple. (4, a glow bloom on the pillar panels, was dropped: it sits too close to the existing photo drift.)

## Approaches
- **GSAP through `useMotionScope` (picked).** It is already the site's one motion entry point. Reduced motion, the footer's Pause motion button and route changes all clean it up with no extra code. Static layers are plain CSS.
- CSS keyframes only: cheaper, but each effect would need its own reduced-motion and Pause guards, and a ripple can't start at the cursor.
- The `motion` library: it is installed, but the site uses GSAP for everything that moves, so a second system would split the cleanup.

## Global rules
- Only `transform` and `opacity` animate. No blur, filter, size or position changes.
- Nothing moves text, and every overlay has `pointer-events: none`, so nothing blocks a click.
- The default CSS state is the finished, still state. If motion is off (reduced motion or Pause motion), the page looks complete.
- Entrances use the site ease (`expo.out`, same as `--ease-out`). Ambient loops use `sine.inOut`.
- At most one ambient loop in view at a time: the hero sweep. The existing photo drift stays as it is.
- No new dependencies.

## 1. Hero: dewy light sweep
- **What:** a soft diagonal band of warm light (`.hero__sheen`, ~45% of the hero's width) glides left to right across the photo, under the ivory wash.
- **Look:** a linear gradient from transparent to `--color-paper` at about 35% alpha, then back to transparent. It should read as a sheen on skin, not a spotlight.
- **Motion:** `xPercent` from -100 to about 260, over 2.4s, `sine.inOut`.
- **Timing:** first pass starts at about 1.1s, after the headline lands (it waits for the intro loader like the rest of the hero). Then it repeats every ~12s (`repeatDelay: 9.6`).
- **Peak opacity:** 1 on the first pass, 0.6 on repeats.
- **Mobile:** the same sweep.

## 2. Treatment cards: texture to smooth
- **What:** a fine grain layer (`.t-card__grain`, a static SVG noise texture with `mix-blend-mode: soft-light`) sits over each card photo, under the label.
- **Motion:** the first time a card scrolls 85% into view, the grain fades from 0.6 to 0 over 1.2s (`power2.out`), staggered 0.08s across cards. The story: texture in, smooth out. Once only.
- **Still state:** grain at opacity 0, so cards look clean.
- **Mobile:** the same.

## 3. Droplet ripple on hover
- **What:** on pointer enter, one soft ring (`.ripple`, 140px circle, 1px `--color-paper` border at about 70% alpha, faint inner fill) appears at the cursor and spreads out.
- **Motion:** scale from 0.15 to 1.8, and opacity from 0.7 to 0, over 0.8s `expo.out`. The ring is then removed. One ring per enter.
- **Where:** treatment cards and the homepage gallery-strip tiles.
- **Devices:** desktop with a fine pointer only. Nothing on touch.

## Left to the builder
Exact gradient stops, the noise frequency and the ring colour, tuned in the screenshot loop against these rules.
