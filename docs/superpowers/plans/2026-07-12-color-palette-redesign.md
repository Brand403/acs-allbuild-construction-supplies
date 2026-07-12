# Color Palette Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Apply the approved Deep Navy, Royal Blue, Electric Cyan, Slate Ink, and Frost White palette throughout the site while preserving readable contrast.

**Architecture:** Define the palette through Tailwind theme and semantic CSS tokens, then migrate direct legacy color utilities according to their role. Protect the result with a source-level palette contract and verify representative responsive UI states in the browser.

**Tech Stack:** React, TanStack Start, Tailwind CSS v4, Node test runner, Playwright

## Global Constraints

- Deep Navy is exactly `#1A1D5C`.
- Royal Blue is exactly `#2A5A9E`.
- Electric Cyan is exactly `#3DABDD`.
- Slate Ink is exactly `#111827`.
- Frost White is exactly `#F8F9FA`.
- Electric Cyan CTA buttons use Deep Navy labels.
- Body copy never uses Electric Cyan.
- Pure white and restrained neutral grays remain available for hierarchy.
- Layout, typography, photography, animation, routing, and form behavior remain unchanged.

---

### Task 1: Palette Contract And Global Tokens

**Files:**

- Create: `src/lib/color-palette.test.ts`
- Modify: `src/styles.css`

**Interfaces:**

- Produces semantic Tailwind tokens `brand`, `brand-secondary`, `accent-warm`, `paper`, `ink`, and `navy` for all later component work.

- [ ] **Step 1: Write a failing source contract**

Assert that `src/styles.css` contains all five exact approved colors, maps `brand` to Royal Blue, `accent-warm` to Electric Cyan, `paper` to Frost White, `ink` to Slate Ink, and `navy` to Deep Navy, and no longer defines the old orange `#d97706` theme accent.

- [ ] **Step 2: Run the contract and verify RED**

Run: `node --test src/lib/color-palette.test.ts`

Expected: FAIL because the approved palette is not yet fully defined.

- [ ] **Step 3: Update global theme and semantic variables**

Set the exact approved colors in `@theme` and `:root`, including readable foreground, border, input, and focus-ring combinations. Keep white cards and restrained gray supporting tokens.

- [ ] **Step 4: Run the contract and verify GREEN**

Run: `node --test src/lib/color-palette.test.ts`

Expected: PASS.

### Task 2: Shared Components And Direct Legacy Colors

**Files:**

- Modify: `src/components/*.tsx`
- Modify: `src/routes/*.tsx`
- Modify: `src/lib/services-data.ts`
- Modify: `src/lib/error-page.ts`

**Interfaces:**

- Consumes the semantic tokens from Task 1.
- Produces a project-wide visible palette with no orange or amber brand treatments.

- [ ] **Step 1: Audit direct color utilities**

Run `rg -n 'amber|orange|sky-|zinc-950|zinc-900|accent-warm|brand' src --glob '*.{tsx,ts,css}'` and classify each use as structural, supporting, attention, reading, canvas, or neutral hierarchy.

- [ ] **Step 2: Migrate shared structural and interactive components**

Apply Deep Navy to structural dark surfaces, Royal Blue to secondary interactions, Electric Cyan to primary actions and focus emphasis, and Deep Navy text to cyan CTAs. Update header, mega menus, heroes, forms, booking panels, shared sections, galleries, accordions, and footer.

- [ ] **Step 3: Migrate route-level treatments**

Apply the same semantic rules to every route and service detail. Retain neutral grays only for secondary copy, dividers, disabled states, and placeholders.

- [ ] **Step 4: Update standalone error styling**

Map its canvas, text, primary action, and secondary action to the approved colors.

- [ ] **Step 5: Re-run the palette contract and source audit**

Run: `node --test src/lib/color-palette.test.ts && rg -n 'amber|orange|#d97706' src --glob '*.{tsx,ts,css}'`

Expected: test passes and search returns no visible legacy brand treatments.

### Task 3: Responsive Visual And Production Verification

**Files:**

- Create or update temporary audit scripts under `tmp/` only as needed.

**Interfaces:**

- Verifies the completed palette without changing application behavior.

- [ ] **Step 1: Run automated checks**

Run the full Node test suite, `npm run lint`, `npm run build`, and `git diff --check`.

Expected: all tests pass, lint has no errors, production build succeeds, and no whitespace errors are reported.

- [ ] **Step 2: Inspect representative desktop states**

At 1440px, inspect the landing page, a service-detail page, desktop mega menus, project lightbox, and lead form. Confirm palette consistency, readable overlays, distinct action hierarchy, and no visible orange.

- [ ] **Step 3: Inspect representative mobile states**

At 390px, inspect the landing page, mobile navigation and About accordion, service-detail page, and form. Confirm text contrast, focus and selected states, and CTA legibility.

- [ ] **Step 4: Correct any visual contrast defects and repeat checks**

Use only the approved palette, white, transparency, and restrained neutral grays. Re-run affected tests and screenshots after each correction.
