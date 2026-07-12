# Service Detail Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild the shared service detail template and give all four service pages two unique, licensed Pexels photographs with dense, readable, responsive layouts.

**Architecture:** Keep all service routes on `ServiceDetail`, expand `ServiceDef` with typed image metadata, and render a common sequence of hero, trust, overview, inclusions, process, booking, and related-service sections. Store downloaded files and their source metadata locally so the UI has no runtime dependency on Pexels.

**Tech Stack:** React, TypeScript, TanStack Router, Tailwind CSS, Lucide React, Node test runner, Vite.

## Global Constraints

- Use two unique no-person Pexels photographs per service.
- Record photographer and source-page metadata for every image.
- Avoid oversized empty gaps; keep each section visually connected.
- Preserve the existing booking flow at `/contact#book`.
- Keep all four detail routes powered by one shared component.

---

### Task 1: Typed Service Media

**Files:**

- Modify: `src/lib/services-data.ts`
- Modify: `src/lib/business-data.test.ts`
- Create: `src/assets/services/SOURCES.md`

**Interfaces:**

- Produces: `ServiceImage { src: string; alt: string; photographer: string; sourceUrl: string }`
- Produces: `ServiceDef.heroImage` and `ServiceDef.detailImage`

- [ ] **Step 1: Write the failing data test**

Add assertions that every service has unique local hero/detail paths, descriptive alt text, a photographer name, and a `pexels.com/photo/` source URL.

- [ ] **Step 2: Verify the test fails**

Run `node --test src/lib/business-data.test.ts` and expect missing `heroImage` or `detailImage` assertions to fail.

- [ ] **Step 3: Source and download images**

Find eight no-person Pexels photographs covering solar installation, solar equipment, air-conditioning equipment, and electrical/mechanical infrastructure. Save optimized local copies under `src/assets/services/` and record source pages in `SOURCES.md`.

- [ ] **Step 4: Add typed image metadata**

Import each asset in `services-data.ts`, define `ServiceImage`, and assign unique hero/detail objects to every `ServiceDef`.

- [ ] **Step 5: Verify the data test passes**

Run `node --test src/lib/business-data.test.ts` and expect all tests to pass.

### Task 2: Shared Page Redesign

**Files:**

- Modify: `src/components/service-detail.tsx`

**Interfaces:**

- Consumes: `ServiceDef.heroImage`, `ServiceDef.detailImage`, process, highlights, and CTA copy.
- Produces: one accessible shared detail-page layout for all service routes.

- [ ] **Step 1: Rebuild the hero**

Render the local hero with `loading="eager"`, breadcrumb, compact service label, title, overview, booking button, and phone button. Use a directional dark overlay and responsive minimum height that reveals the following trust band.

- [ ] **Step 2: Add the trust and overview bands**

Place a four-item trust strip directly below the hero. Pair the detail image with problem/solution content in a compact split layout with service-specific icon and outcome framing.

- [ ] **Step 3: Rework inclusions and process**

Render included work as scan-friendly bordered rows and process steps as a connected responsive timeline. Use an explicit responsive layout for four- and five-step services to avoid orphaned empty columns.

- [ ] **Step 4: Tighten conversion content**

Keep the contextual booking panel close to the process, use a compact related-services band, and retain the final CTA without repeated oversized spacing.

### Task 3: Visual and Build Verification

**Files:**

- Modify only files required to correct verified layout defects.

**Interfaces:**

- Consumes: all four `/services/*` routes.
- Produces: verified desktop and mobile service pages.

- [ ] **Step 1: Run static checks**

Run `npm run lint`, `node --test src/lib/business-data.test.ts`, `npm run build`, and `git diff --check`. Fix only errors introduced by this work.

- [ ] **Step 2: Inspect every route**

Use browser screenshots at desktop and mobile widths for `/services/solar-design`, `/services/solar-supply`, `/services/aircon`, and `/services/electrical-mechanical`. Confirm images load, text does not overlap, section gaps are balanced, and calls to action work.

- [ ] **Step 3: Review the final diff**

Confirm changes are limited to service media, service data/tests, the shared detail component, attribution docs, and unavoidable generated route/build artifacts.
