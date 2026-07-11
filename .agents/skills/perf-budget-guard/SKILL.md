---
name: perf-budget-guard
description: Audits bundle size and runtime performance impact of new components, especially animation/3D and treatment-imagery-heavy ones. Use before merging any feature that adds animation libraries, image galleries, or heavy assets.
---

# Perf Budget Guard Skill

## When to use
Before merging scroll-motion, kinetic-typography, or any treatment/before-after gallery work. Also run when a PR adds a new dependency.

## Budget
- Max +150KB (gzipped) JS added per route for any single animation feature.
- Max +50KB for a single new npm dependency — if over, check for a lighter alternative or lazy-load it.
- Largest Contentful Paint must stay under 2.5s on throttled 4G in Lighthouse.
- No more than one heavy animation library loaded per route.

## Image-heavy content (treatment/before-after photos)
- Every treatment/result image must be lazy-loaded (`loading="lazy"` or IntersectionObserver-gated) unless it's the LCP hero image.
- Serve responsive sizes (`srcset`) — clinic photography is often high-res; never ship an uncompressed original to the DOM.
- Before/after pairs: load both images together (avoid layout shift when the second appears) and keep total pair weight under ~200KB combined, compressed (WebP/AVIF).

## Checks to run
1. `npm run build` then check bundle analyzer output for the affected route.
2. Confirm animation-heavy components are dynamically imported (`next/dynamic` / `React.lazy`) if below-the-fold.
3. Confirm treatment/gallery images use `next/image` (or equivalent) with proper `sizes` — not raw `<img>` with full-res source.
4. Report findings as: current size, budget, pass/fail, and one concrete suggestion if failing.