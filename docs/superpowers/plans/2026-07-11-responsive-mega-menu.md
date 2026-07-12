# Responsive Mega Menu Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build compact, accessible desktop mega menus and a dense responsive mobile drawer, while matching the header estimate button to the site's current CTA design.

**Architecture:** Keep menu rendering in `SiteHeader`, but extract deterministic open/close transitions into a small pure state module that can be tested without a browser. Desktop menus share one controlled active-menu value so only one can open at a time; mobile accordion state remains independent inside the drawer.

**Tech Stack:** React 19, TanStack Router, TypeScript, Tailwind CSS, Lucide React, Node test runner, Playwright visual verification.

## Global Constraints

- Do not add new runtime dependencies.
- Menus must be content-driven and viewport-constrained, with no decorative empty space.
- Desktop interaction must support hover, click, keyboard focus, Escape, and outside-click dismissal.
- The estimate CTA must use the same modest-radius, solid-orange, icon-led design as current page CTAs.

---

### Task 1: Controlled Desktop Menu State

**Files:**

- Create: `src/lib/header-menu-state.ts`
- Create: `src/lib/header-menu-state.test.ts`
- Modify: `src/components/site-header.tsx`

**Interfaces:**

- Produces: `MenuName = "services" | "about"`, `toggleMenu(current, requested)`, and `closeMenu()`.
- Consumes: React state and DOM dismissal events inside `SiteHeader`.

- [ ] Write tests proving click toggles one menu, switching closes the previous menu, and dismissal returns `null`.
- [ ] Run `node --test src/lib/header-menu-state.test.ts` and confirm it fails because the module does not exist.
- [ ] Implement the pure state helpers and connect one controlled `activeMenu` state to both desktop triggers.
- [ ] Add Escape and outside-click dismissal, plus focus and pointer opening behavior.
- [ ] Re-run the menu-state test and confirm it passes.

### Task 2: Compact Desktop Mega Menus

**Files:**

- Modify: `src/components/site-header.tsx`

**Interfaces:**

- Consumes: `activeMenu`, `SERVICES`, `aboutLinks`, and existing business constants.
- Produces: two content-driven menu panels with compact footer actions.

- [ ] Replace the fixed-width panel and embedded `BookingPanel` with a viewport-constrained two-column link grid.
- [ ] Add a compact footer row containing the view-all link and consultation action.
- [ ] Keep panel alignment within the centered header container and add clear active, hover, and focus-visible states.
- [ ] Restyle the desktop estimate CTA to the site's current rectangular orange button language.

### Task 3: Dense Mobile Navigation

**Files:**

- Modify: `src/components/site-header.tsx`

**Interfaces:**

- Consumes: existing drawer and accordion state.
- Produces: scrollable mobile navigation with compact divided rows and dense accordion links.

- [ ] Replace floating rounded cards with one bordered navigation surface and divided rows.
- [ ] Add icons and descriptions to accordion destinations without reducing touch targets below 44px.
- [ ] Close accordion and drawer state consistently after navigation.
- [ ] Restyle the mobile estimate CTA to match the desktop CTA.

### Task 4: Visual and Project Verification

**Files:**

- Verify: `src/components/site-header.tsx`
- Verify: `src/lib/header-menu-state.test.ts`

**Interfaces:**

- Consumes: running development server at `http://127.0.0.1:8080/`.
- Produces: desktop and mobile evidence of responsive menu behavior.

- [ ] Run the menu-state test and existing data tests.
- [ ] Capture desktop screenshots with Services and About menus open at 1440px width.
- [ ] Capture mobile screenshots with the drawer and accordions open at 390px width.
- [ ] Verify no clipping, empty panel regions, overflow, overlap, or unreadable text.
- [ ] Run `npm run lint`, `npm run build`, and `git diff --check`.
