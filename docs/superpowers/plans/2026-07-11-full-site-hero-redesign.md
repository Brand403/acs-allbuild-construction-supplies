# Full-Site Hero Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Give every user-facing route a page-specific full-viewport image hero and a polished, dense, accessible page layout consistent with the approved service-detail design.

**Architecture:** Add typed route hero data and one reusable `PageHero` component for non-service pages. Keep route-specific content in each route, align service heroes to the same viewport rules, and store all Pexels assets and source records locally.

**Tech Stack:** React 19, TypeScript, TanStack Start/Router, Tailwind CSS 4, Lucide React, Node test runner, Vite.

## Global Constraints

- Use `100vh` heroes on desktop and `100svh` on mobile.
- Redesign Home, Services, About, Service Area, Reviews, Contact, Consultation, and all service detail pages.
- Use unique no-person Pexels hero photographs with local optimized copies and attribution.
- Preserve routes, form behavior, business data, navigation, sitemap, and booking path.
- Avoid oversized gaps, nested cards, generated images, hotlinked runtime images, and card radii above 8px.

---

### Task 1: Page Hero Data and Assets

**Files:**

- Create: `src/lib/page-hero-data.ts`
- Create: `src/assets/pages/SOURCES.md`
- Create: `src/assets/pages/*.webp`
- Modify: `src/lib/business-data.test.ts`

**Interfaces:**

- Produces: `PageHeroKey`, `PageHeroImage`, `PAGE_HERO_IMAGES`, and `getPageHeroImage(key)`.
- Consumed by: `PageHero` and all non-service routes.

- [ ] **Step 1: Add a failing test** requiring unique local image paths, descriptive alt text, photographer names, and Pexels source URLs for `home`, `services`, `about`, `service-area`, `reviews`, `contact`, and `consultation`.
- [ ] **Step 2: Run** `node --test src/lib/business-data.test.ts` and confirm failure because page hero metadata is missing.
- [ ] **Step 3: Source seven no-person Pexels photographs**, download optimized copies into `src/assets/pages/`, and inspect each image.
- [ ] **Step 4: Implement typed metadata** using static `new URL(..., import.meta.url).href` references and record every source in `SOURCES.md`.
- [ ] **Step 5: Re-run** `node --test src/lib/business-data.test.ts` and confirm all assertions pass.

### Task 2: Reusable Full-Viewport Hero

**Files:**

- Create: `src/components/page-hero.tsx`
- Modify: `src/components/service-detail.tsx`
- Modify: `src/styles.css`

**Interfaces:**

- Consumes: `PageHeroImage`, title, eyebrow, description, primary/secondary actions, image position, and optional supporting content.
- Produces: an accessible hero with eager image loading, directional overlay, fixed-header-safe composition, and next-section cue.

- [ ] **Step 1: Build `PageHero`** with semantic heading, actions, `min-h-[100svh] md:min-h-screen`, short-screen padding safeguards, and a reduced-motion-safe scroll cue.
- [ ] **Step 2: Align service heroes** to `100svh`/`100vh`, retain breadcrumb and service actions, and preserve the approved detail layout.
- [ ] **Step 3: Add only shared CSS needed** for reduced motion and stable viewport behavior.
- [ ] **Step 4: Run lint and build** to catch component or class errors before route migration.

### Task 3: Landing, Services, and About

**Files:**

- Modify: `src/routes/index.tsx`
- Modify: `src/routes/services.index.tsx`
- Modify: `src/routes/about.tsx`

**Interfaces:**

- Consumes: `PageHero`, hero metadata, existing business/service/about data.
- Produces: project-focused Home, directory-focused Services, and story-focused About pages.

- [ ] **Step 1: Replace the Home hero** with `PageHero`, retain Newgen as the first signal, and tighten proof, service, process, review, and booking sections into connected full-width bands.
- [ ] **Step 2: Replace the Services header** with a directory hero and restructure the service list using restrained repeated items with clear actions.
- [ ] **Step 3: Replace the About header** with a story hero and tighten purpose, credentials, accordion, and local-support content.
- [ ] **Step 4: Check all three rendered routes** for unique image, one `h1`, working actions, and balanced section spacing.

### Task 4: Service Area and Reviews

**Files:**

- Modify: `src/routes/service-area.tsx`
- Modify: `src/routes/reviews.tsx`

**Interfaces:**

- Consumes: `PageHero`, coverage/review/trust data, existing map.
- Produces: geographic Service Area and proof-led Reviews pages.

- [ ] **Step 1: Add the Service Area hero** and connect coverage, trust, map, and consultation bands without floating-page gaps.
- [ ] **Step 2: Add the Reviews hero** with rating content and restructure testimonials and trust summaries into readable bands.
- [ ] **Step 3: Check both rendered routes** for hero content, map/review continuity, text fit, and working calls to action.

### Task 5: Contact and Consultation

**Files:**

- Modify: `src/routes/contact.tsx`
- Modify: `src/routes/consultation.tsx`

**Interfaces:**

- Consumes: `PageHero`, `LeadForm`, contact/business data, booking hash behavior.
- Produces: action-focused Contact and decision-focused Consultation pages.

- [ ] **Step 1: Add the Contact hero** with phone and estimate actions, then place contact methods, quote form, office details, and map directly below.
- [ ] **Step 2: Add the Consultation hero** and keep consultation promises and form focused without duplicating Contact copy.
- [ ] **Step 3: Verify `/contact#book`** still scrolls to the quote form and both forms retain their existing behavior.

### Task 6: Full-Site Verification

**Files:**

- Modify only files required to fix defects demonstrated by verification.

**Interfaces:**

- Consumes: every user-facing route.
- Produces: a verified production-ready redesign.

- [ ] **Step 1: Run** `node --test src/lib/business-data.test.ts`, `npm run lint`, `npm run build`, and `git diff --check`.
- [ ] **Step 2: Request every user-facing route** from the running dev server and confirm route-specific hero assets and headings appear in rendered output.
- [ ] **Step 3: Inspect representative desktop and mobile layouts** for image framing, text fit, button reachability, section gaps, and overlap.
- [ ] **Step 4: Review the final diff** and preserve all unrelated existing user changes.
