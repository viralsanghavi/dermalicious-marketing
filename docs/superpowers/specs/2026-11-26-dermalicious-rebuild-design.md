# Dermalicious website rebuild: design

Date: 2026-11-26. Source brief: "Dermalicious website.pdf" (17 pages, website strategy plus legal and FAQ copy).

## Intent

Dermalicious by Dr. Bindiya Mukhi Kataria (Mulund West, Mumbai) wants a site that reads as a premium skin, aesthetics and wellness destination, not a conventional dermatology clinic. It tells one story as the visitor scrolls: the five pillars (Skin, Hair, Longevity, Performance, Recovery), the clinic, the founder, the treatments. The goal is consultation enquiries. The user also asked for modern animation (Framer Motion's current `motion` package) and parallax.

## Goals

- Rebuild the whole site to the brief: new palette, new type, new structure, about 20 routes.
- Homepage as a scroll story: hero, pillars, about, treatment cards, founder, reviews slot, location and contact.
- One dedicated page for each of the five treatment areas.
- Calm, editorial motion with parallax on photographs. Reduced-motion users get a still page.
- Copy follows the brief's voice rules, enforced by a small check script.
- Every photo is a Pexels stand-in, in one folder and one map, so the client's real photos drop in without code changes.

## Non-goals

- No backend, CMS, booking system or payments.
- No blog articles, reviews or media logos written by me: they are the client's (see Client must supply).
- No server-side rendering or prerendering in this pass (see Constraints).
- No lightbox, no dark mode, no multi-language.

## Anti-goals

- Anything that reads as a salon promotion: urgency, offers, bounce, tilt, flashing, autoplay with sound.
- Medical claims I invented. Treatment pages use only facts that are in the PDF.
- A stock photo of a person presented as Dr. Bindiya, or as a real client, or as a real event.
- Banned words anywhere on the site: best, top, No. 1, guaranteed, flawless, perfect, permanent, instant, painless, miracle, transform, anti-ageing cure, offer, deal, limited slots.

## Approaches considered

- **A. React Router v7 framework mode, prerendered to static pages.** Best for search, uses the existing `app/` scaffold. Not chosen.
- **B. Keep the Vite single page, add client-side routing.** Smallest change, one stack. **Chosen by the user.**
- **C. Astro with React islands.** Best speed and search, adds a third stack and discards both codebases. Not chosen.

Consequence of B: pages are rendered in the browser, so Google sees each route later than it would under A. Mitigation: per-route title and description, a sitemap, `MedicalClinic` structured data already in `index.html`. Upgrade path if search matters more later: add `vite-react-ssg` to prerender the same routes with no component changes.

## Constraints

- Stack stays Vite 5 + React 18 (`package.json`). Add `react-router-dom`, `motion`, `lenis`. `gsap` is already installed.
- Hosting is Firebase (`firebase.json`, public folder `dist`). It has no single-page rewrite today, so deep links 404. Add `rewrites: [{ source: "**", destination: "/index.html" }]`.
- Brief's palette: Warm Ivory `#EDE5D9`, Champagne `#C9B9A5`, Olive `#4B513C`, Espresso `#30271F`, Off White `#FAF8F4`.
- Brief's type: Cormorant Garamond for headings (already loaded), Manrope for body (replaces Inter). Buttons are small uppercase with tracking.
- Text must keep 4.5:1 contrast: espresso or olive on ivory or off-white. Champagne is decoration only, never text.

## The design

### Routes

| Path | Page |
|---|---|
| `/` | Home story |
| `/about` | About Dermalicious (the "About us" text from page 16) |
| `/treatments` | Index of the five cards |
| `/treatments/advanced-dermatology`, `skin-rejuvenation`, `hair-restoration`, `iv-therapy`, `recovery-longevity` | One page each |
| `/experts` | Dr. Bindiya, two-column profile, large portrait slot |
| `/gallery` | Photo grid |
| `/blog` | Index; calm empty state until the client writes articles |
| `/media` | Media presence; calm empty state until logos arrive |
| `/faq` | The 24 FAQs (25 as written, minus the duplicate Contrast Therapy question) as an accordion |
| `/contact` | Details, map link, enquiry form |
| `/terms`, `/privacy` | Legal text from the PDF |

Nav (from the mockup): Home, About, Treatments, Wellness & Recovery, Our Experts, Contact, plus a **Book a Consultation** button. Wellness & Recovery links to `/treatments/recovery-longevity`. Footer carries About us, Gallery, Blogs, Media presence, FAQs, Location, Contact, and below that Rights reserved, Terms & Conditions, Privacy Policy.

### Homepage story, in order

1. **Hero.** Full-width editorial photograph, slow vertical parallax. Headline "The New Standards of Aesthetics, Wellness & Recovery". Supporting line: Skin, Hair, Longevity, Performance, Recovery. Buttons: Book a consultation, Explore treatments.
2. **Pillars.** Five icons in a row. This is the one pinned GSAP sequence: as the visitor scrolls, each pillar takes focus and the background photo crossfades. On small screens it becomes a plain stacked list.
3. **About.** "Where Aesthetic Care Meets Wellness & Recovery", text left, arched photo right drifting against the scroll (counter-parallax). Uses `video01.mp4` in the arch only if on review it shows skin or the clinic; otherwise a photograph.
4. **Treatments grid.** Five clickable cards, each with its image drifting inside the frame. Each opens its page.
5. **Founder.** Portrait slot, name, qualifications, one pull line, link to `/experts`.
6. **Reviews.** Built, hidden until the client supplies real reviews.
7. **Location and contact.** Address, call, WhatsApp, email, Instagram, directions link, enquiry form.

### Treatment pages

Photo hero, one introductory sentence, then the modalities the PDF names, each with the PDF's own definition where one exists (Contrast Therapy, Infrared Sauna, Hydrogen Therapy, IV Therapy, PRP and GFC), then the FAQs that apply, then the consultation call to action. Nothing else is stated as fact.

- Advanced Dermatology: acne and scar-related care, and the dermatology services the PDF lists.
- Skin Rejuvenation: HydraFacial, Photofacial, chemical peels, Q-Switch Laser Toning, Carbon Peel, PRX Peel, Microneedling Radiofrequency.
- Hair Restoration: Hair PRP, Hair GFC, scalp assessment.
- IV Therapy: definition and the need for assessment.
- Recovery & Longevity: Cold Plunge, Contrast Therapy, Red Light, Infrared Sauna, Hydrogen, Normatec Compression.

### Look

Ivory page, off-white cards, olive primary button, espresso text. Large photographs with arched masks (as in the mockup) instead of the mockup's wavy dividers. Generous space, short sentences, no exclamation marks, no emojis, no icons from emoji.

### Motion system

- Tokens: ease-out `cubic-bezier(0.23, 1, 0.32, 1)`; reveals 700-900ms (marketing, allowed longer); hovers 200ms; stagger 60ms; route change fade 250ms.
- `motion/react`: load-in of the hero, in-view reveals (once, opacity and 16px rise), card hovers (photo scales 1.03, arrow moves 4px), route transitions, and all parallax via `useScroll` and `useTransform`.
- GSAP ScrollTrigger: the one pinned pillars sequence only, plus its integration with Lenis.
- Lenis smooth scroll site-wide.
- Only `transform` and `opacity` are animated. Nothing tilts, bounces or loops. Hover effects only where a pointer exists.
- `prefers-reduced-motion`: Lenis off, parallax off, pinning off, reveals become instant. Nothing stays hidden.
- Dropped from the old site: the loading screen, the scroll-scrubbed canvas video (334 lines), the animated background.

### Content and files

- All text lives in `src/content/` (`site.js`, `treatments.js`, `faq.js`, `legal.js`), copied from the PDF. Contact facts come from the current site: phone +91 83568 45135, WhatsApp, Instagram `dermaliciousbybindiya`, email `dermaliciousclinic@gmail.com`.
- Photos in `public/images/`, mapped by slot name in `src/content/photos.js`, each logged in `public/images/CREDITS.md` with its Pexels link and photographer. Photos are resized to 2000px wide or less.
- Enquiry form: no server. It composes a prefilled WhatsApp message, with a consent checkbox. Nothing is stored.
- `scripts/copy-check.mjs` fails the build if any banned word appears in `src/`.

### Verification

`npm run build` passes, the copy check passes, every route loads in the browser at 1440 and 390 widths with no console errors, deep links work under the Firebase rewrite, and the site is checked with reduced motion on.

## Calls I made (change any)

1. Hero headline from the brief's text, not the mockup's "Where Science Meets the Art of Wellbeing".
2. Address: FAQ version (Rewa Estate, Unit 207, 2nd floor, Divya Jyot building, MG Road, Mulund West 400080). It conflicts with the current site's "Dr. Mukhi's Raj Hospital, Devidayal Rd". One value in `site.js`; the client must confirm.
3. Nav follows the mockup, with the page-2 wording kept as the button label.
4. The portrait slot and the Dr. Bindiya and events gallery slots hold non-person stand-ins (clinic details), never a stock face.
5. FAQ fixes: the duplicated "What is Contrast Therapy?" is merged using the fuller answer, and the duplicate "21" numbering is corrected. Needs the client's nod.
6. Privacy Policy says "premium aesthetic and dental treatments". I change "dental" to "dermatological" and flag it; it is legal text, so the client must confirm.
7. Terms placeholders ([Insert Date], legal entity, URL) stay visible as written until the client supplies them.
8. Old `src/components` are replaced. The unused `app/` scaffold, `build/` and `dist/` are left alone; removing them is a separate decision.

## Client must supply

Real photographs (hero, clinic, treatments, Dr. Bindiya portrait, events), reviews with permission, blog articles, media logos, confirmed address, legal entity name, website URL, effective dates for Terms and Privacy.

## Left to the builder

Exact spacing and type scale, icon choice (one consistent line set), which Pexels photos fit each slot, copy for page introductions beyond the PDF's facts (kept to one plain sentence each).
