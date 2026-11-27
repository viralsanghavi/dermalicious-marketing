# Dermalicious Rebuild Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking. Do not commit unless the user asks.

**Goal:** Rebuild the Dermalicious site as about 20 routes in the brief's palette and voice, with calm `motion` + GSAP + Lenis animation and parallax.

**Architecture:** Existing Vite + React SPA gains `react-router-dom`. All prose lives in `src/content/*.js` (plain ESM, so `node --test` can check it). Pure helpers in `src/lib/` carry the testable logic; components stay thin. Motion is `motion/react` for reveals, hovers, route fades and `useScroll` parallax; GSAP ScrollTrigger drives only the pinned pillars sequence; Lenis smooths scroll.

**Tech Stack:** Vite 5, React 18, react-router-dom, motion, lenis, gsap (installed), `node --test`.

**Spec:** `docs/superpowers/specs/2026-11-26-dermalicious-rebuild-design.md`

## Global Constraints

- Palette: Warm Ivory `#EDE5D9`, Champagne `#C9B9A5`, Olive `#4B513C`, Espresso `#30271F`, Off White `#FAF8F4`. Champagne is never text.
- Type: Cormorant Garamond headings, Manrope body. Buttons: small uppercase with tracking.
- Banned in all site copy: best, top, No. 1, guaranteed, flawless, perfect, permanent, instant, painless, miracle, transform, anti-ageing cure, offer, deal, limited slots. No exclamation marks, no emojis.
- Animate only `transform` and `opacity`. Nothing tilts, bounces or loops. Ease `cubic-bezier(0.23, 1, 0.32, 1)`; reveals 700-900ms; hovers 200ms; stagger 60ms; route fade 250ms.
- `prefers-reduced-motion`: Lenis, parallax and pinning off; reveals instant; nothing stays hidden.
- Treatment pages state only facts present in the PDF. No invented reviews, articles or logos. No stock face presented as Dr. Bindiya.
- Contact: phone +91 83568 45135, WhatsApp `918356845135`, Instagram `dermaliciousbybindiya`, email `dermaliciousclinic@gmail.com`. Address (to confirm): Rewa Estate, Unit 207, 2nd floor, Divya Jyot building, MG Road, Mulund West, Mumbai 400080.
- Firebase needs `rewrites: [{ "source": "**", "destination": "/index.html" }]`.

## Review Focus

1. Refresh or deep link on `/treatments/hair-restoration`, and an unknown slug `/treatments/xyz`: page renders, unknown slug shows a not-found page, never blank. (Task 1, Task 7)
2. Reduced motion: parallax range is zero and `Reveal` content is visible with no animation. (Task 4)
3. Enquiry form: empty name or message, unchecked consent blocks sending; emoji, `&`, `#` and newlines in the message survive URL encoding. (Task 6)
4. Empty states: `/blog` and `/media` with zero items render a calm message; reviews with zero items render nothing. (Task 6, Task 9)
5. Banned words in any copy, including capitalised and plural forms, and the client's own legal and FAQ wording that legitimately contains some (waivers by exact phrase). (Task 2)

## File Structure

- `src/routes.js`: `routes` array of `{ path, title, description }`; feeds router, page meta, sitemap, tests.
- `src/content/`: `site.js`, `treatments.js`, `faq.js`, `legal.js`, `photos.js`.
- `src/lib/`: `motion.js`, `whatsapp.js`.
- `src/hooks/`: `usePageMeta.js`, existing `useReducedMotion.js`.
- `src/components/`: `Layout`, `Header`, `Footer`, `Button`, `Reveal`, `Parallax`, `ArchImage`, `SmoothScroll`, `Hero`, `Pillars`, `AboutBlock`, `TreatmentCards`, `Founder`, `Reviews`, `EnquiryForm`, `FaqList`.
- `src/pages/`: one file per route group (Home, About, Treatments, TreatmentDetail, Experts, Gallery, Blog, Media, Faq, Contact, Legal, NotFound).
- `scripts/`: `copy-check.mjs`, `copy-waivers.json`, `sitemap.mjs`.
- `tests/`: `content.test.mjs`, `lib.test.mjs`, `photos.test.mjs`.
- Old `src/components/*` (AnimatedBackground, LoadingScreen, VideoStory, etc.) are deleted in Task 6 once nothing imports them.

---

### Task 1: Foundation, router shell, tokens

**Files:** Modify `package.json`, `firebase.json`, `index.html`, `src/main.jsx`, `src/App.jsx`, `src/styles.css`. Create `src/routes.js`, `src/hooks/usePageMeta.js`, `src/components/{Layout,SmoothScroll}.jsx`, `src/pages/NotFound.jsx`, `scripts/sitemap.mjs`, `tests/lib.test.mjs`.

**Interfaces:**
- Produces: `routes: { path: string; title: string; description: string }[]` (all 16 paths: the spec's table with the five treatment pages expanded); `usePageMeta(title: string, description: string): void`; CSS variables `--ivory --champagne --olive --espresso --offwhite`.

- [ ] **Step 1:** In `tests/lib.test.mjs` write `routes has unique paths, each with title and description` and `routes contains the five treatment paths and /terms and /privacy`. Run `node --test tests/` and see it fail.
- [ ] **Step 2:** `npm i react-router-dom motion lenis`. Add scripts `"test": "node --test tests/"`, `"check": "node scripts/copy-check.mjs"`, `"prebuild": "node scripts/sitemap.mjs"`.
- [ ] **Step 3:** Implement `src/routes.js` and make the tests pass.
- [ ] **Step 4:** Add the Firebase rewrite. Swap the Google Fonts link to Cormorant Garamond + Manrope. Keep the JSON-LD block; set `streetAddress` to the MG Road address.
- [ ] **Step 5:** `styles.css`: tokens, base type scale, `.btn` (uppercase, tracking), focus ring, `.skip-link`, reduced-motion media query. Delete the old taupe/beige variables.
- [ ] **Step 6:** `App.jsx`: `BrowserRouter`, `Layout` with `<Outlet/>`, one placeholder element per route, `NotFound` as `*`. `SmoothScroll` starts Lenis unless reduced motion and connects it to `gsap.ticker` and `ScrollTrigger.update`. `usePageMeta` sets `document.title` and the description meta.
- [ ] **Step 7:** `scripts/sitemap.mjs` writes `public/sitemap.xml` (plus `robots.txt`) from `routes`.
- [ ] **Step 8:** `npm test` passes; `npm run build` passes; `npm run dev`, open `/treatments/hair-restoration` directly: placeholder renders. Open `/nope`: not-found page.

### Task 2: Content files and copy check

**Files:** Create `src/content/{site,treatments,faq,legal}.js`, `scripts/copy-check.mjs`, `scripts/copy-waivers.json`, `tests/content.test.mjs`.

**Interfaces:**
- Produces: `site` (`name, doctor, phone, whatsapp, email, instagram, address, mapsUrl`); `treatments: { slug, title, intro, modalities: { name, text? }[], faqIds: number[] }[]` and `findTreatment(slug): Treatment | undefined`; `faq: { id: number; q: string; a: string }[]`; `legal: { terms: Section[]; privacy: Section[] }` with `Section = { heading: string; paragraphs?: string[]; bullets?: string[] }`.

- [ ] **Step 1:** Write tests: `faq has 24 entries with ids 1 to 24 in order`; `faq contains exactly one Contrast Therapy question`; `treatments slugs are the five route slugs`; `findTreatment('xyz') is undefined`; `every treatment faqId exists`; `site.whatsapp is 918356845135`; `no exclamation marks in content`; `copy-check passes on src/` (spawns the script, expects exit 0). Run, see failures.
- [ ] **Step 2:** Transcribe the PDF into the content files, verbatim except the Calls in the spec (merge the duplicate Contrast Therapy answer using the fuller one; renumber; change "dental" to "dermatological" in privacy section 2). Treatment `intro` is one plain sentence built only from PDF facts; modalities per the spec.
- [ ] **Step 3:** `copy-check.mjs`: scan `src/**/*.{js,jsx}` string content for the banned list, case-insensitive, exact words (so `offers` and `topic` pass, `Offer`, `Perfect`, `transform` do not), ignoring the CSS property uses `transform:` and `"transform"`. Exit 1 listing file and line. `copy-waivers.json` lists exact phrases to skip; seed it with the client's own wording: "safest and best", "can be guaranteed", "do not guarantee", "does not guarantee".
- [ ] **Step 4:** `npm test` and `npm run check` pass.

### Task 3: Pexels stand-in photos

**Files:** Create `public/images/*.jpg`, `public/images/CREDITS.md`, `src/content/photos.js`, `tests/photos.test.mjs`.

**Interfaces:**
- Produces: `photos: Record<SlotName, { src: string; alt: string }>` with slots `hero, about, pillar-skin, pillar-hair, pillar-longevity, pillar-performance, pillar-recovery, card-advanced-dermatology, card-skin-rejuvenation, card-hair-restoration, card-iv-therapy, card-recovery-longevity, founder, contact, gallery-1` to `gallery-12`.

- [ ] **Step 1:** Write `photos.test.mjs`: `every slot file exists`, `every file is 450KB or less`, `CREDITS.md names every file`, `alt text is non-empty and has no banned word`. See it fail.
- [ ] **Step 2:** Find one fitting Pexels photo per slot with the built-in browser (calm interiors, skincare, hair, IV drip, sauna, cold plunge, red light; `founder` and gallery "Dr. Bindiya"/events slots use clinic detail shots, no faces presented as her). Download each from `images.pexels.com` at `w=2000`, resize with `sips -Z 2000`, and compress to 450KB or less. If Pexels blocks automated downloads, stop and tell the user.
- [ ] **Step 3:** Fill `photos.js` and `CREDITS.md` (file, Pexels URL, photographer). Tests pass.

### Task 4: Motion primitives

**Files:** Create `src/lib/motion.js`, `src/components/{Reveal,Parallax,ArchImage,Button}.jsx`; add to `tests/lib.test.mjs`.

**Interfaces:**
- Produces: `ease: number[]`, `dur = { hover: 0.2, reveal: 0.8, route: 0.25 }`, `stagger = 0.06`; `parallaxRange(reduced: boolean, strength: number): [number, number]` (`[0, 0]` when reduced); `<Reveal delay?>` (once-in-view fade plus 16px rise; renders visible with no animation when reduced); `<Parallax strength? className?>` (wraps children, translates Y with `useScroll`/`useTransform`); `<ArchImage photo ratio? parallax?>` (arched mask, inner image drifts, scales 1.03 on parent hover); `<Button to|href variant="primary"|"ghost">`.

- [ ] **Step 1:** Tests: `parallaxRange(true, 40) equals [0, 0]`, `parallaxRange(false, 40) equals [-40, 40]`. Fail, implement, pass.
- [ ] **Step 2:** Implement components using `useReducedMotion`. Hover effects inside `@media (hover: hover) and (pointer: fine)`.
- [ ] **Step 3:** Browser check on a scratch route: with reduced motion emulated, `Reveal` content is visible and `Parallax` does not move.

### Task 5: Header, Footer, route transition

**Files:** Create `src/components/{Header,Footer}.jsx`; modify `Layout.jsx`.

- [ ] **Step 1:** `Header`: logo wordmark, nav (Home, About, Treatments, Wellness & Recovery, Our Experts, Contact), olive "Book a consultation" button, mobile menu button with `aria-expanded`, 44px tap targets, current-page state. Hides on scroll down, returns on scroll up (transform only).
- [ ] **Step 2:** `Footer`: About us, Gallery, Blogs, Media presence, FAQs, Location, Contact; below it Rights reserved, Terms & Conditions, Privacy Policy; phone, WhatsApp icon beside contact details, email, Instagram.
- [ ] **Step 3:** `Layout`: skip link, `AnimatePresence` fade keyed by `location.pathname` (250ms), scroll to top on route change.
- [ ] **Step 4:** Browser check at 1440 and 390: nav works, menu opens and closes with keyboard, no console errors.

### Task 6: Homepage story

**Files:** Create `src/lib/whatsapp.js`, `src/components/{Hero,Pillars,AboutBlock,TreatmentCards,Founder,Reviews,EnquiryForm}.jsx`, `src/pages/Home.jsx`; add to `tests/lib.test.mjs`. Delete old `src/components` files no longer imported and `src/hooks` leftovers.

**Interfaces:**
- Produces: `buildWhatsAppUrl(input: { name: string; message: string; consent: boolean }): string | null` (null if name or message is blank after trim, or consent is false; otherwise `https://wa.me/918356845135?text=` plus the encoded text); `<Reviews items={[]}>` renders null when empty; `<TreatmentCards/>` links each card to `/treatments/<slug>`.

- [ ] **Step 1:** Tests: `buildWhatsAppUrl returns null without consent`, `returns null for blank name or message`, `encodes emoji, &, # and newlines` (decoded text equals the input). Fail, implement, pass.
- [ ] **Step 2:** `Hero` (headline "The New Standards of Aesthetics, Wellness & Recovery", pillar line, two buttons, slow photo parallax, load-in once). `Pillars` (five icons; GSAP pin on desktop crossfades pillar photos; plain stacked list below 768px and under reduced motion; kill triggers on unmount). `AboutBlock` ("Where Aesthetic Care Meets Wellness & Recovery", `ArchImage` counter-drifting; check `public/video01.mp4` first and use it in the arch only if it shows skin or the clinic). `TreatmentCards` (five cards, inner image parallax). `Founder`, `Reviews`, location and contact block with `EnquiryForm` (visible labels, error under its field, consent checkbox, opens WhatsApp).
- [ ] **Step 3:** Delete the old components; `npm run build` passes.
- [ ] **Step 4:** Browser check at 1440 and 390 with normal and reduced motion: story reads in order, pin releases cleanly, no horizontal scroll, form blocks bad input.

### Task 7: Treatments index and detail pages

**Files:** Create `src/pages/{Treatments,TreatmentDetail}.jsx`.

- [ ] **Step 1:** `Treatments` reuses `TreatmentCards`. `TreatmentDetail` reads `:slug`, calls `findTreatment`; unknown slug renders `NotFound`. Page: photo hero, intro sentence, modalities list, applicable FAQs (from `faqIds`), consultation button.
- [ ] **Step 2:** Browser check: all five pages at 1440 and 390; `/treatments/xyz` shows not-found; refresh on a detail page works under `npm run preview`.

### Task 8: Experts, About, Contact

**Files:** Create `src/pages/{Experts,About,Contact}.jsx`.

- [ ] **Step 1:** `Experts`: small heading "Meet the founder", main heading with qualifications and designation, sub headline "Beyond Skin. A Broader Perspective on Wellbeing.", profile text in two columns, large portrait slot (`founder` photo), link to Contact.
- [ ] **Step 2:** `About`: the "An Integrated Approach to Aesthetics, Wellness & Recovery" text from page 16 with photos. `Contact`: details with icons, directions link built from `site.mapsUrl`, `EnquiryForm`.
- [ ] **Step 3:** Browser check at 1440 and 390.

### Task 9: FAQ, Gallery, Blog, Media, Terms, Privacy

**Files:** Create `src/components/FaqList.jsx`, `src/pages/{Faq,Gallery,Blog,Media,Legal}.jsx`.

- [ ] **Step 1:** `FaqList`: accordion of `<button aria-expanded>` rows, height-free animation (opacity plus `grid-template-rows` swap), Enter and Space work, one open at a time.
- [ ] **Step 2:** `Gallery`: 12-photo grid with category labels Therapies and Clinic only. `Blog` and `Media`: calm empty-state message (no placeholder articles or logos), still linked from the footer. `Legal` renders `legal.terms` or `legal.privacy` with section headings and bullets.
- [ ] **Step 3:** Browser check: keyboard operates the accordion; legal pages readable at 390; empty states render.

### Task 10: Polish and verification

- [ ] **Step 1:** Run `npm test`, `npm run check`, `npm run build`: all pass.
- [ ] **Step 2:** In the browser at 1440 and 390, visit every route: no console errors, no horizontal scroll, one `h1` per page, images have alt text.
- [ ] **Step 3:** Emulate reduced motion and revisit Home and a treatment page: nothing moves, nothing hidden.
- [ ] **Step 4:** Check contrast of text on ivory and off-white with the browser; fix any pair under 4.5:1.
- [ ] **Step 5:** Report to the user: stand-in photos used, waivers kept, flagged content calls, items the client must supply.
