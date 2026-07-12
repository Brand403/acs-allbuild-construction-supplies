# Responsive Site Gutter Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Apply 24px mobile, 48px tablet, and 100px desktop gutters consistently across every page-level frame.

**Architecture:** A global `site-gutter` utility owns responsive edge spacing. Shared layout components and direct landing/service bands consume it, while internal controls retain their local padding.

**Tech Stack:** React, TypeScript, Tailwind CSS, global CSS, Node test runner, Playwright.

## Global Constraints

- Do not change card, form, menu, button, lightbox, or drawer padding.
- Desktop page frames must not retain `max-w-7xl` caps.
- No horizontal overflow at supported viewports.

---

### Task 1: Shared Gutter Contract

**Files:**

- Create: `src/lib/layout-gutter.test.ts`
- Modify: `src/styles.css`

- [ ] Test all three gutter values and critical component usage.
- [ ] Run the test and confirm it fails.
- [ ] Add the `site-gutter` utility.
- [ ] Run the test after component integration.

### Task 2: Shared Frames

**Files:**

- Modify: `src/components/site-header.tsx`
- Modify: `src/components/site-footer.tsx`
- Modify: `src/components/page-hero.tsx`
- Modify: `src/components/page-sections.tsx`
- Modify: `src/components/recent-projects.tsx`

- [ ] Replace page-level `px-6` with `site-gutter`.
- [ ] Remove page-frame `max-w-7xl` caps while preserving narrow content constraints.

### Task 3: Landing and Service Frames

**Files:**

- Modify: `src/routes/index.tsx`
- Modify: `src/components/service-detail.tsx`

- [ ] Apply `site-gutter` to every direct page band and hero/trust frame.
- [ ] Remove top-level width caps without changing repeated-item padding.

### Task 4: Verification

- [ ] Measure gutters at 390px, 768px, 1440px, and 1950px.
- [ ] Verify landing and service-detail layouts have no overflow.
- [ ] Run all tests, lint, production build, and `git diff --check`.
