# Newgen Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Apply `REDESIGN_PROMPT.md` to the existing Newgen Engineering Services TanStack React site using the current in-repo Newgen content as the source of truth because `info.txt` and an old website URL are absent.

**Architecture:** Keep the current route structure and replace template-like sections with reusable data-driven components. Centralize business identity, contact links, service areas, social/profile links, stats, FAQs, reviews, and process copy in one shared module so header, footer, forms, and pages stay consistent. Use existing Tailwind v4/Radix/lucide dependencies without adding heavy new packages.

**Tech Stack:** React 19, TanStack Router/Start, Vite, Tailwind CSS v4, Radix UI components already present, lucide-react, sonner, react-day-picker/date-fns, Node's built-in test runner.

## Global Constraints

- Do not rewrite published git history because this editor-connected branch synchronizes commits.
- Keep every existing route and section category; replace and expand content rather than deleting user-facing sections.
- Primary booking CTAs must point to `/contact#book`.
- The FAQ appears on the landing page only.
- Use existing Newgen identity: Newgen Engineering Services, phone `0962 541 7146`, secondary phone `0909 886 3869`, email `newgen.engr@gmail.com`, service areas across Iloilo, Capiz, and Panay.
- Do not claim real third-party accreditation that is not present in the repository.
- Avoid adding external runtime dependencies unless the existing stack cannot reasonably support the feature.

---

### Task 1: Shared Data Foundation

**Files:**

- Create: `src/lib/business-data.test.ts`
- Create: `src/lib/business-data.ts`
- Modify: `src/lib/services-data.ts`

**Interfaces:**

- Produces: `BUSINESS`, `CONTACT_METHODS`, `PROFILE_LINKS`, `STATS`, `SERVICE_AREAS`, `FAQS`, `PROCESS_STEPS`, `REVIEWS`, `BOOKING_PATH`, `formatPhoneHref(phone: string): string`.
- Consumes: existing `SERVICES` array from `src/lib/services-data.ts`.

- [ ] **Step 1: Write the failing test**

```ts
import assert from "node:assert/strict";
import { describe, test } from "node:test";
import {
  BOOKING_PATH,
  BUSINESS,
  FAQS,
  PROFILE_LINKS,
  SERVICE_AREAS,
  formatPhoneHref,
} from "./business-data";

describe("business data", () => {
  test("keeps booking CTAs anchored to the quote form", () => {
    assert.equal(BOOKING_PATH, "/contact#book");
  });

  test("normalizes Philippine phone numbers into tel hrefs", () => {
    assert.equal(formatPhoneHref("0962 541 7146"), "tel:+639625417146");
  });

  test("contains real Newgen contact and trust content", () => {
    assert.equal(BUSINESS.name, "Newgen Engineering Services");
    assert.equal(BUSINESS.email, "newgen.engr@gmail.com");
    assert.ok(PROFILE_LINKS.length >= 4);
    assert.ok(SERVICE_AREAS.length >= 20);
    assert.ok(FAQS.length >= 5);
  });
});
```

- [ ] **Step 2: Run test to verify it fails**

Run: `node --test src/lib/business-data.test.ts`

Expected: FAIL because `src/lib/business-data.ts` does not exist.

- [ ] **Step 3: Write minimal implementation**

Create `src/lib/business-data.ts` with typed business/contact/profile/stat/FAQ/review/process data and a `formatPhoneHref` helper. Export `BOOKING_PATH = "/contact#book"`.

- [ ] **Step 4: Run test to verify it passes**

Run: `node --test src/lib/business-data.test.ts`

Expected: PASS.

### Task 2: Shared Redesign Components

**Files:**

- Modify: `src/components/page-sections.tsx`
- Create: `src/components/about-accordion.tsx`
- Create: `src/components/booking-panel.tsx`

**Interfaces:**

- Consumes: `BOOKING_PATH`, `BUSINESS`, shared copy arrays from `business-data.ts`.
- Produces: `Kicker`, `PageHeader`, `FinalCTA`, `Section`, `AboutAccordion`, `AboutPanel`, `BookingPanel`.

- [ ] **Step 1: Implement shared section primitives**

Update `page-sections.tsx` so `Kicker` renders the shared vertical gold bar, `PageHeader` uses the new hero styling, and `FinalCTA` links primary CTAs to `/contact#book` and call CTAs to the primary phone number.

- [ ] **Step 2: Implement about accordion and booking panel**

Create reusable accessible accordion and navy booking panel components used by homepage, about page, and mega menus.

- [ ] **Step 3: Verify with typecheck/build**

Run: `bun run build`

Expected: build reaches compilation or reports only issues from later untouched files.

### Task 3: Header, Footer, and Scroll Behavior

**Files:**

- Modify: `src/components/site-header.tsx`
- Modify: `src/components/site-footer.tsx`
- Modify: `src/routes/__root.tsx`
- Modify: `src/styles.css`

**Interfaces:**

- Consumes: `BOOKING_PATH`, `BUSINESS`, `PROFILE_LINKS`, `SERVICES`, `formatPhoneHref`.
- Produces: centered-logo header, mega dropdowns, mobile drawer, updated footer, hash-aware scroll behavior.

- [ ] **Step 1: Replace header**

Implement utility bar, centered desktop navigation, services/about mega menus, booking panel reuse, and mobile full-screen drawer with expandable Services/About groups.

- [ ] **Step 2: Replace footer**

Render consistent service links, service-area quick link, contact details, and profile links from shared data.

- [ ] **Step 3: Add global scroll restoration**

Set `history.scrollRestoration = "manual"` and skip scroll-to-top when a hash is present so `/contact#book` can scroll to the form.

### Task 4: Page Redesigns

**Files:**

- Modify: `src/routes/index.tsx`
- Modify: `src/routes/about.tsx`
- Modify: `src/routes/service-area.tsx`
- Modify: `src/routes/reviews.tsx`
- Modify: `src/components/service-detail.tsx`

**Interfaces:**

- Consumes: shared section components, service data, business data, existing `hero-solar.webp`.
- Produces: full-bleed hero, stats band, find-us-on, services, about accordion, booking, process, reviews, FAQ, service-area, and service detail layouts.

- [ ] **Step 1: Redesign homepage**

Replace current homepage sections with the prompt-aligned sequence: hero, stats, find-us-on, services, about accordion, booking panel, process, reviews, FAQ, final CTA.

- [ ] **Step 2: Redesign about and service area**

Add deep-link anchors `#why-choose-us`, `#mission-vision`, `#trusted`, sticky service-area intro, chip grid, trust elements, lazy map band, and CTA.

- [ ] **Step 3: Redesign reviews and service detail pages**

Use shared headers/kickers, Google-style review summary, service detail booking CTAs, and closing CTA.

### Task 5: Contact Form

**Files:**

- Modify: `src/components/lead-form.tsx`
- Modify: `src/routes/contact.tsx`

**Interfaces:**

- Produces: `LeadForm` with service card radiogroup, conditional custom service field, consent-gated submit, optional date/time popovers, toast/reset, and `id="book"`.

- [ ] **Step 1: Replace form behavior**

Implement derived `canSubmit = service && custom-if-needed && name && phone && consent`, keep all non-submit card triggers as `type="button"`, and show a toast on submit.

- [ ] **Step 2: Add contact hash scroll**

On `/contact`, use `useLocation` and `requestAnimationFrame` to scroll `#book` into view when the hash matches.

### Task 6: Verification

**Files:**

- Modify as needed based on verification failures.

- [ ] **Step 1: Run data tests**

Run: `node --test src/lib/business-data.test.ts`

Expected: PASS.

- [ ] **Step 2: Run lint**

Run: `bun run lint`

Expected: exit 0.

- [ ] **Step 3: Run production build**

Run: `bun run build`

Expected: exit 0.

- [ ] **Step 4: Inspect diff**

Run: `git diff --stat && git diff --check`

Expected: no whitespace errors; diff matches redesign scope.
