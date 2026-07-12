# Mobile Navigation, Stats, And Projects Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Improve mobile header alignment, stats density, and Recent Projects navigation while preserving desktop layouts.

**Architecture:** Keep responsive behavior local to the existing header, landing route, and Recent Projects component. Use Tailwind breakpoint classes for layout changes and a native scroll-snap track with React state and refs for mobile carousel controls.

**Tech Stack:** React, TanStack Start, Tailwind CSS v4, Node test runner, Playwright

## Global Constraints

- Mobile is verified at 390px and desktop at 1440px.
- Desktop navigation, four-column stats, and project grid remain intact.
- Mobile project controls wrap and retain native touch scrolling.
- Existing lightbox behavior remains intact.

---

### Task 1: Responsive Contracts

**Files:**

- Create: `src/components/mobile-layout.test.ts`
- Modify: `src/components/site-header.tsx`
- Modify: `src/routes/index.tsx`

- [ ] Write source contracts for edge-aligned mobile header and 2x2 mobile stats.
- [ ] Run the test and verify it fails.
- [ ] Implement breakpoint-specific header and stats classes.
- [ ] Run the test and verify it passes.

### Task 2: Mobile Project Carousel

**Files:**

- Modify: `src/components/recent-projects.tsx`
- Modify: `src/lib/projects-data.test.ts`

- [ ] Add a failing contract for mobile scroll snap, one-card width, controls, and desktop grid preservation.
- [ ] Add active slide state, slide refs, previous/next handlers, counter, and snap track.
- [ ] Preserve card buttons and lightbox behavior.
- [ ] Run focused tests and verify they pass.

### Task 3: Responsive Verification

**Files:**

- Update: `tmp/palette-audit.mjs`

- [ ] Verify geometry and controls at 390px with Playwright.
- [ ] Verify desktop geometry remains unchanged at 1440px.
- [ ] Run all tests, lint, production build, and `git diff --check`.
