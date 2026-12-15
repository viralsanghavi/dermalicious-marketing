# Skin-themed motion Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add the hero light sweep, the texture-to-smooth treatment cards and the droplet hover ripple.

**Architecture:**
- All motion runs through `useMotionScope` (`src/lib/gsap.js`), so reduced motion, Pause motion and unmount cleanup come free.
- Static layers live in `src/styles.css`, and their default state is the finished, still one.
- Each effect is checked in the browser preview: at most 4 rounds, desktop plus 375px each round, fixing the 3 biggest gaps against the spec rules.

**Tech Stack:** React 18, Vite 5, GSAP 3 (already installed), `node --test`.

**Spec:** `docs/superpowers/specs/2026-12-02-skin-motion-design.md`

## Global Constraints
- Only `transform` and `opacity` animate. No new dependencies.
- Every overlay has `pointer-events: none`. Its default CSS state is the still, finished look.
- Entrance ease is `EASE` (`expo.out`). Loops use `sine.inOut`.
- No commits: the user commits and pushes.

## Review Focus
- Toggling Pause motion mid-sweep: the sheen must vanish. (`mm.revert()` handles it; check once in the preview.)
- Cards already in view on load, e.g. scrolled into place by a hash: the grain must still clear. `start: 'top 85%'` fires immediately for those.
- Hovering fast across several cards: one ring per enter, each removed when done, so no build-up of DOM nodes.
- Touch devices: no ripple. Guarded by `DESKTOP` matchMedia.
- The hero on a 375px screen: the sheen must stay under the ivory wash and not wash out the headline.

---

### Task 1: CSS layers and their static test

**Files:**
- Modify: `src/styles.css` (append to the motion section after line ~336)
- Create: `tests/motion.test.mjs`

**Produces:** classes `.hero__sheen`, `.t-card__grain`, `.ripple`.

- [ ] **Step 1: Write `tests/motion.test.mjs`.** Read `src/styles.css` and, for each of the three selectors, assert that its rule contains `pointer-events: none` and `opacity: 0`.
- [ ] **Step 2: Run `npm test`.** Expected: the 3 new assertions FAIL.
- [ ] **Step 3: Add the three rules.**
  - `.hero__sheen` sits inside `.hero__bg`, below its `::after` wash.
  - `.t-card__grain` sits at `z-index: 1` with `mix-blend-mode: soft-light` and an inline SVG `feTurbulence` data URI.
  - `.ripple` is a 140px circle with `translate(-50%,-50%)` positioning.
- [ ] **Step 4: Run `npm test`.** Expected: 24 pass.

### Task 2: Hero light sweep
**Files:** Modify `src/components/Hero.jsx`

- [ ] **Step 1: Add the sheen element.** Put `<span className="hero__sheen" />` inside `.hero__bg`, after the `<img>`.
- [ ] **Step 2: Add the sweep to the existing hero timeline.**
  - At position 1.1, add a child timeline that tweens `.hero__sheen` from `xPercent: -100` to `260` (2.4s, `sine.inOut`), with opacity 0→1→0.
  - Add a second looping tween at peak opacity 0.6 with `repeat: -1, repeatDelay: 9.6`.
- [ ] **Step 3: Run the screenshot loop.** Desktop + 375px, max 4 rounds.

### Task 3: Texture-to-smooth cards
**Files:** Modify `src/components/TreatmentCards.jsx`

- [ ] **Step 1: Add the grain element.** Put `<span className="t-card__grain" aria-hidden="true" />` in each `.t-card`, after the `ArchImage`.
- [ ] **Step 2: Add the fade.** Use `useMotionScope` on a `<ul>` ref to run `gsap.fromTo('.t-card__grain', { opacity: 0.6 }, { opacity: 0, duration: 1.2, ease: 'power2.out', stagger: 0.08, scrollTrigger: { trigger: ref.current, start: 'top 85%', once: true } })`.
- [ ] **Step 3: Run the screenshot loop.**

### Task 4: Droplet ripple
**Files:**
- Create: `src/lib/ripple.js`, exporting `useRipple(ref, selector: string)`.
- Modify: `TreatmentCards.jsx` (selector `.t-card`) and `GalleryStrip.jsx` (selector `.arch`).

- [ ] **Step 1: Write `useRipple`.**
  - Inside `useMotionScope(ref, ({ desktop }) => …, { responsive: true })`, do nothing unless `desktop`.
  - Delegate a `pointerenter` handler (capture) on `ref.current`. When `e.target.matches(selector)`:
    - Append a `span.ripple` at the pointer's offset.
    - Tween `scale` 0.15→1.8 and `opacity` 0.7→0 over 0.8s `EASE`.
    - Remove the span `onComplete`.
  - Return a cleanup that removes the listener and any live rings.
- [ ] **Step 2: Wire it up.** Call it from both components.
- [ ] **Step 3: Run the screenshot loop.** Hover states are desktop only. At 375px, confirm nothing changes.

### Task 5: Verify
- [ ] **Step 1: Run `npm test`.** Expected: all pass.
- [ ] **Step 2: Run `npm run build`.** Expected: exit 0.
- [ ] **Step 3: Check reduced motion in the preview.** Emulate `prefers-reduced-motion: reduce` and confirm there is no sheen, no grain and no ripple.
