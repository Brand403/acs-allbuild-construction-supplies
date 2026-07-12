# Hero Decoration Removal Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Remove Explore scroll cues and leading kicker lines from every page and service-detail hero while preserving content-section kickers.

**Architecture:** Change only the two shared hero implementations. Add a source-level regression test that covers both hero components and separately confirms the regular section kicker retains its line.

**Tech Stack:** React, TypeScript, Node test runner, Playwright.

## Global Constraints

- Preserve hero eyebrow text and spacing.
- Preserve all non-hero `Kicker` styling.
- Do not add runtime dependencies.

---

### Task 1: Hero Decoration Regression

**Files:**

- Create: `src/components/hero-decoration.test.ts`
- Modify: `src/components/page-hero.tsx`
- Modify: `src/components/service-detail.tsx`

**Interfaces:**

- Consumes: the source of both shared hero implementations.
- Produces: hero markup without Explore cues or line spans.

- [ ] Add assertions that both hero files omit `Explore`, `ArrowDown`, and the hero line class while `page-sections.tsx` retains its kicker line.
- [ ] Run the test and confirm it fails against current hero markup.
- [ ] Remove the two scroll anchors, line spans, unused icon import, and obsolete `nextId` prop handling.
- [ ] Run the test and confirm it passes.

### Task 2: Rendered Verification

**Files:**

- Verify: `src/components/page-hero.tsx`
- Verify: `src/components/service-detail.tsx`

**Interfaces:**

- Consumes: development server routes.
- Produces: visual and build evidence.

- [ ] Verify the homepage and all service detail routes contain no visible Explore cue or hero kicker line.
- [ ] Run all Node tests, lint, production build, and `git diff --check`.
