---
name: dermalicious-brand
description: Applies the Dermalicious brand system — colors, typography, tone, and motif — to any component, page, or copy for the site. Use for every UI task on this project; this is the source of truth for brand tokens, overriding Mantine defaults.
---

# Dermalicious Brand Skill

## Brand
Dermalicious — "Skin. Hair. Recovery." An aesthetic clinic / dermatology brand. Tone is warm, clinical-but-not-cold, confident, calm. Not a drugstore skincare brand — think boutique clinic, not mass retail.

## Color tokens (use these, never hardcode hex or Mantine defaults)

| Token | Hex | Use |
|---|---|---|
| `ink` | `#231F20` | body text, wordmark, primary headings |
| `ink-soft` | `#4A4544` | secondary/muted text |
| `taupe` | `#C2B59B` | primary accent — buttons, active states, the dot motif |
| `taupe-dark` | `#A69679` | hover/pressed states, borders on taupe elements |
| `taupe-light` | `#E8E2D6` | section backgrounds, card fills, dividers |
| `cream` | `#FBF9F5` | page background — never pure white |
| `white` | `#FFFFFF` | cards/elevated surfaces sitting on cream |

Add these to `theme.ts` under `theme.colors` (as a 10-shade Mantine color array per token, or as CSS custom properties — confirm which pattern the project already uses before adding a new one).

## Typography

- **Headlines / wordmark-adjacent text**: Alegreya Sans. Use for `<h1>`–`<h3>`, hero copy, nav logo text.
- **Body / serif accents**: GE Serif — ⚠️ PLACEHOLDER, not yet confirmed/sourced. Until real font files are provided, fall back to a similar humanist serif (e.g. "Lora" or system serif) and flag it in the PR/output as a placeholder needing the real font.
- Tagline style (`SKIN. HAIR. RECOVERY.`) — small caps, wide letter-spacing (`letter-spacing: 0.15–0.2em`), never bold.

## Motif

- The logo's dot-cluster (varying-size circles forming a loose flower/molecule shape) is a reusable brand motif. Use it