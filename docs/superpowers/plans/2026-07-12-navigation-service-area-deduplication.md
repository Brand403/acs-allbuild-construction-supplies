# Navigation Service Area Deduplication Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Remove standalone Service area header links while retaining the About-menu destination.

**Architecture:** Keep route data unchanged and simplify only `SiteHeader` rendering. A source regression ensures the standalone desktop and mobile entries do not return.

**Tech Stack:** React, TypeScript, Node test runner, Playwright.

### Task 1: Navigation Deduplication

**Files:**

- Create: `src/components/site-header-navigation.test.ts`
- Modify: `src/components/site-header.tsx`

- [ ] Add a failing test for standalone Service area entries.
- [ ] Remove the desktop link and mobile row.
- [ ] Renumber mobile Reviews and Contact.
- [ ] Verify About data still contains Service area.
- [ ] Run browser checks, all tests, lint, build, and diff validation.
