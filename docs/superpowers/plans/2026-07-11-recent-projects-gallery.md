# Recent Projects Gallery Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add a responsive six-image project gallery with an accessible lightbox and reduce hero headings to a minimalist scale.

**Architecture:** Store project media and captions in a typed data module, with pure wraparound navigation helpers tested through Node. Render interaction in a focused `RecentProjects` component and keep the landing route responsible only for section placement.

**Tech Stack:** React 19, TypeScript, Tailwind CSS, Lucide React, Node test runner, Playwright.

## Global Constraints

- Use only the six supplied Facebook project images and links.
- Do not add runtime dependencies.
- Preserve uncropped images inside the lightbox.
- Support mouse, touch, and keyboard interaction.

---

### Task 1: Project Data and Navigation

**Files:**

- Create: `src/lib/projects-data.ts`
- Create: `src/lib/projects-data.test.ts`
- Create: `public/assets/projects/project-1.webp` through `project-6.webp`

**Interfaces:**

- Produces: `Project`, `PROJECTS`, `previousProjectIndex(index, count)`, and `nextProjectIndex(index, count)`.

- [ ] Write tests requiring six unique local images, six Facebook links, descriptions, and wraparound navigation.
- [ ] Run the test and confirm it fails because the module is absent.
- [ ] Copy the six inspected Facebook images into public assets and implement project metadata and helpers.
- [ ] Run the test and confirm it passes.

### Task 2: Accessible Gallery and Lightbox

**Files:**

- Create: `src/components/recent-projects.tsx`
- Modify: `src/routes/index.tsx`

**Interfaces:**

- Consumes: `PROJECTS` and navigation helpers.
- Produces: `RecentProjects` landing-page section.

- [ ] Build the responsive grid with image buttons, factual captions, and Facebook links.
- [ ] Build the modal lightbox with close, previous, next, counter, description, and Facebook action.
- [ ] Add keyboard navigation, body scroll lock, focusable icon controls, and accessible dialog labels.
- [ ] Insert the section between Why Newgen and How it works.

### Task 3: Minimal Hero Typography

**Files:**

- Modify: `src/components/page-hero.tsx`
- Modify: `src/components/service-detail.tsx`
- Modify: `src/components/hero-decoration.test.ts`

**Interfaces:**

- Produces: matching `30/36/48px` hero heading scale.

- [ ] Add source assertions for the shared minimalist heading scale.
- [ ] Update both hero components to `text-3xl md:text-4xl lg:text-5xl`.
- [ ] Run the tests and confirm they pass.

### Task 4: Browser and Build Verification

**Files:**

- Verify: landing page and one service-detail route.

**Interfaces:**

- Produces: desktop/mobile visual evidence and complete project checks.

- [ ] Capture desktop and mobile gallery screenshots.
- [ ] Open first and last projects and verify previous/next wraparound plus Escape close.
- [ ] Verify image loading, no horizontal overflow, and readable captions.
- [ ] Run all tests, lint, production build, and `git diff --check`.
