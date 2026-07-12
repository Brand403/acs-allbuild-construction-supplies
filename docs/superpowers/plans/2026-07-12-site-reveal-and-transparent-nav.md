# Site Reveal and Transparent Navigation Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add consistent text reveals across all pages and make the top-state main navigation fully transparent.

**Architecture:** Define reveal targeting and delay calculation in a pure tested module. A root-level React controller discovers matching content on route changes, applies IntersectionObserver state, and delegates visual behavior to global CSS.

**Tech Stack:** React 19, TanStack Router, TypeScript, CSS, IntersectionObserver, Node test runner, Playwright.

## Global Constraints

- No new runtime dependencies.
- Text remains visible when JavaScript is unavailable.
- Reduced-motion users receive no reveal animation.
- Navigation is solid whenever a menu is open.

---

### Task 1: Reveal Contract

**Files:**

- Create: `src/lib/scroll-reveal.ts`
- Create: `src/lib/scroll-reveal.test.ts`

**Interfaces:**

- Produces: `REVEAL_SELECTOR` and `revealDelay(index)`.

- [ ] Test the required text selectors and stagger cap.
- [ ] Run the test and confirm the missing module fails.
- [ ] Implement the selector and pure delay helper.
- [ ] Run the test and confirm it passes.

### Task 2: Root Reveal Controller

**Files:**

- Create: `src/components/scroll-reveal.tsx`
- Modify: `src/routes/__root.tsx`
- Modify: `src/styles.css`

**Interfaces:**

- Consumes: `REVEAL_SELECTOR`, `revealDelay`, and current pathname.
- Produces: one-time reveal behavior and reduced-motion CSS fallback.

- [ ] Observe text elements after every route render and assign section-local delays.
- [ ] Reveal intersecting elements once and disconnect cleanly.
- [ ] Add opacity/translate transitions and reduced-motion overrides.
- [ ] Mount the controller once in the root route.

### Task 3: Transparent Top Navigation

**Files:**

- Modify: `src/components/site-header.tsx`

**Interfaces:**

- Consumes: existing `headerSolid` state.
- Produces: truly transparent top-state classes and unchanged solid-state classes.

- [ ] Remove top-state background, blur, border, and shadow.
- [ ] Apply backdrop blur only to the solid state.

### Task 4: Browser and Build Verification

**Files:**

- Verify: landing page, service page, and reduced-motion context.

**Interfaces:**

- Produces: browser screenshots and complete project checks.

- [ ] Verify transparent and scrolled navigation states.
- [ ] Verify reveal transitions and post-animation visibility on desktop/mobile.
- [ ] Verify reduced-motion elements are immediately visible.
- [ ] Run all tests, lint, production build, and `git diff --check`.
