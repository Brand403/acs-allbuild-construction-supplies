# Landing Page Recovery Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Repair every broken site image and rebuild the landing page into a focused seven-section experience with a redesigned FAQ.

**Architecture:** Serve photography from `public/assets/` using stable root-relative URLs, keeping metadata independent of SSR module URLs. Replace the landing route's repeated blocks with one route-local sequence built from existing business and service data plus shared hero/footer components.

**Tech Stack:** React 19, TypeScript, TanStack Start/Router, Tailwind CSS 4, Lucide React, Node test runner, Playwright CLI, Vite.

## Global Constraints

- Keep all existing FAQ questions and answers.
- Fix image delivery on every route, not only Home.
- Preserve routing, forms, business data, header, footer, and booking path.
- Use 8px maximum card radii and avoid nested cards or decorative empty sections.
- Preserve Pexels attribution manifests.

---

### Task 1: Stable Public Image Delivery

**Files:**

- Create: `public/assets/pages/*.webp`
- Create: `public/assets/services/*.webp`
- Modify: `src/lib/page-hero-data.ts`
- Modify: `src/lib/services-data.ts`
- Modify: `src/lib/page-hero-data.test.ts`
- Modify: `src/lib/business-data.test.ts`

**Interfaces:**

- Produces browser-safe `PageHeroImage.src` and `ServiceImage.src` values under `/assets/`.
- Consumed by existing `PageHero` and `ServiceDetail` image elements.

- [ ] **Step 1: Change metadata tests** to require `/assets/pages/*.webp` and `/assets/services/*.webp`; run both tests and confirm failure against current `/src/assets/` URLs.
- [ ] **Step 2: Copy verified source photographs** into matching `public/assets/pages/` and `public/assets/services/` directories.
- [ ] **Step 3: Replace `new URL(..., import.meta.url).href` metadata** with exact root-relative public URLs.
- [ ] **Step 4: Run tests** and confirm all metadata assertions pass.
- [ ] **Step 5: Request every image URL** from the dev server and confirm HTTP 200 with an image content type.

### Task 2: Focused Landing Page

**Files:**

- Modify: `src/routes/index.tsx`

**Interfaces:**

- Consumes existing `BUSINESS`, `STATS`, `TRUST_POINTS`, `SERVICES`, `PROCESS_STEPS`, `REVIEWS`, `REVIEW_SUMMARY`, `FAQS`, `PageHero`, `SiteHeader`, and `SiteFooter`.
- Produces one landing page with hero, proof, services, why Newgen, process/reviews, FAQ, and final CTA.

- [ ] **Step 1: Remove the profile-directory section**, duplicate booking panel, repeated image blocks, floating rating badge, and oversized final CTA.
- [ ] **Step 2: Build a compact proof band** combining the four metrics with three trust outcomes.
- [ ] **Step 3: Build a service directory** as four divided items with icons, clear descriptions, and direct links.
- [ ] **Step 4: Build the Why Newgen split** with one public supporting image and four concise differentiators.
- [ ] **Step 5: Combine process and reviews** into a connected dark process band followed by a compact three-review proof band.
- [ ] **Step 6: Redesign FAQ** as a full-width divided accordion with one open answer and all existing content.
- [ ] **Step 7: Add one compact final booking band** immediately before the footer.

### Task 3: Browser and Build Verification

**Files:**

- Modify only files needed to correct demonstrated defects.

**Interfaces:**

- Consumes the landing page and every image-backed route.
- Produces verified desktop/mobile screenshots and a production-ready build.

- [ ] **Step 1: Capture desktop and mobile full-page screenshots** with Playwright and confirm hero/supporting images render nonblank.
- [ ] **Step 2: Capture the service-detail reference** and confirm its hero and detail image both render.
- [ ] **Step 3: Run** `node --test src/lib/business-data.test.ts src/lib/page-hero-data.test.ts`, `npm run lint`, `npm run build`, and `git diff --check`.
- [ ] **Step 4: Check all user-facing routes** for successful responses, one `h1`, and expected image URLs.
