---
name: figma-to-react
description: Converts Figma design tokens and components into React + Tailwind + shadcn/ui components via the Figma MCP connection, using Dermalicious brand tokens. Use when implementing a new screen, section, or component directly from a Figma frame.
---

# Figma to React Skill

## When to use
Any task starting from a Figma frame/component reference, or requests like "build this section from the Figma file."

## Workflow
1. Pull the frame via the Figma MCP tool — get layout, spacing, color tokens, typography scale.
2. Map Figma color/spacing tokens to the **Dermalicious brand tokens** (see `dermalicious-brand` skill) via Tailwind config (`tailwind.config.ts` theme.extend.colors) — `ink`, `ink-soft`, `taupe`, `taupe-dark`, `taupe-light`, `cream`, `white`. Never hardcode hex values in `className` or inline styles; always use the Tailwind token classes (e.g. `bg-cream`, `text-ink`, `bg-taupe`).
3. Match auto-layout direction/gap in Figma to Tailwind flex/grid utilities (`flex flex-col gap-4`, etc.).
4. For components, prefer shadcn/ui primitives (`Button`, `Card`, `Sheet`, etc. from `components/ui/`) as the base, restyled with brand tokens, over building from scratch.
5. For text styles, map Figma type styles to Alegreya Sans (headings) or GE Serif/fallback (body/accents) per the brand skill via Tailwind font family classes — don't inline font-size or import a different font.
6. Flag anything in the Figma frame that implies motion (arrows, "on scroll" annotations, prototype transitions) — hand off to `scroll-motion` or `kinetic-typography` skill rather than guessing the animation.
7. Export any custom icons/illustrations as SVG, inline as React components (not `<img>`), so they can be styled/animated later. The dot-cluster motif especially should be an inline SVG component, not a raster image, so its color can follow the taupe token and it can be animated.
8. Any treatment/result imagery (before-after, skin close-ups) — flag for the perf-budget-guard skill's lazy-load rule and confirm alt text is written.

## Rules
- Always check `components/ui/` for an existing shadcn component before building a new one from scratch.
- Background default is `bg-cream`, not white, unless the frame explicitly shows an elevated card (`bg-white`).
- Compose with `cn()` (from `lib/utils.ts`) when merging conditional Tailwind classes — standard shadcn convention.