# Landing Page Recovery Design

## Goal

Repair broken local image delivery and rebuild the landing page into a focused, readable sequence that matches the approved service-detail quality without removing useful FAQ content.

## Root Cause

Hero and service image metadata currently uses `new URL(..., import.meta.url).href` inside modules rendered by TanStack Start SSR. In the running browser, those references produce unusable asset URLs. The result is black hero backgrounds and broken gray detail images even though the files exist and the production build includes them.

The landing page also assigns equal visual importance to too many sections, repeats the same solar photograph, repeats conversion prompts, and includes a separate profile-directory block that interrupts the service narrative.

## Image Delivery Fix

- Move site photography into stable public asset directories.
- Reference images with root-relative `/assets/...` URLs in hero and service metadata.
- Keep metadata tests, updating them to require public asset paths.
- Verify image requests return HTTP 200 from the running app and render nonblank pixels in browser screenshots.
- Preserve Pexels source manifests and attribution.

## Landing Page Sequence

1. Full-viewport image hero with Newgen, concise offer, estimate action, and services action.
2. Compact proof band combining key metrics and trust signals.
3. Service directory using four structured horizontal or compact repeated items.
4. Why Newgen editorial split using one supporting photograph and concise engineering differentiators.
5. Process and selected client proof combined into one connected dark/light sequence.
6. Redesigned FAQ accordion with compact rows, strong question hierarchy, one open answer, and no oversized container.
7. One final booking band followed by the footer.

## Removed or Consolidated Content

- Remove the separate "Find us across the web" section; profile links remain in the hero/footer where useful.
- Remove the duplicate standalone booking panel in the middle of the page.
- Remove repeated uses of the same solar image.
- Remove the floating rating badge.
- Consolidate reviews into the process/proof sequence while keeping representative testimonials.
- Retain every existing FAQ question and answer in the redesigned FAQ section.

## Visual Rules

- Follow the service-detail page's restrained full-width bands, dividers, and 8px maximum card radius.
- Use one dominant heading per section and shorter supporting copy.
- Maintain consistent section padding without decorative gaps.
- Keep the orange accent for actions and signals, not large decorative surfaces.
- Ensure the landing page remains comfortable at 390px mobile width and common desktop widths.

## Scope

The image delivery repair applies to every route that uses page or service photography. The structural redesign applies only to the landing page. Other page layouts remain unchanged.

## Validation

- Run image metadata tests in red-green order.
- Verify every public image URL returns HTTP 200.
- Capture full-page desktop and mobile screenshots of the landing page.
- Compare the result against the approved service-detail page for hierarchy, spacing, and content density.
- Run lint, tests, production build, route checks, and `git diff --check`.
