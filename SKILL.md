---
name: scroll-motion
description: Implements scroll-triggered and kinetic-typography animations in React using GSAP/Framer Motion. Use when building hero sections, product reveals, or any scroll-linked motion for the ecommerce site. Enforces 60fps budget and prefers CSS transforms over layout-triggering properties.
---

# Scroll Motion Skill

## When to use
- Hero section reveals, product card stagger-ins, kinetic type headlines, parallax layers.

## Rules
1. Animate only `transform` and `opacity` — never `top/left/width/height`.
2. Every scroll-triggered animation must have a `prefers-reduced-motion` fallback.
3. GSAP ScrollTrigger instances must be killed on unmount (React cleanup).
4. Budget: no single animated route should add >150KB to the JS bundle. Check with the perf-budget-guard skill before merging.

## Pattern
[concrete GSAP + React hook example here]