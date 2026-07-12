# Full-Site Hero and Page Redesign

## Goal

Extend the approved service-detail visual language across every user-facing page. Each route must look intentional, use a full-viewport image hero, remain easy to scan, and avoid oversized empty gaps between useful content.

## Routes

The redesign covers:

- Home
- Services index
- About
- Service Area
- Reviews
- Contact
- Consultation
- Solar Design service detail
- Solar Supply service detail
- Aircon service detail
- Electrical and Mechanical service detail

The sitemap XML and route layout files do not receive visual interfaces.

## Hero System

A reusable `PageHero` component will provide the common structure for all non-service pages. The existing service-detail hero will be aligned to the same viewport and interaction rules.

- Desktop height: `100vh`.
- Mobile height: `100svh`, with a `100vh` fallback where needed.
- Heroes account for the fixed header while preserving a full first-viewport composition.
- Every hero uses a page-specific local Pexels photograph, directional contrast overlay, kicker or breadcrumb, literal page heading, concise supporting copy, and one or two relevant actions.
- A subtle next-section cue remains visible at the bottom of the hero.
- Hero images load eagerly and use stable dimensions; below-the-fold images load lazily.
- Text and calls to action remain readable and reachable on short mobile screens.

## Route Personality

### Home

Project-focused hero with Newgen as the first signal, a direct estimate action, and a secondary services action. The remaining page becomes a sequence of compact proof, service, process, review, and booking bands.

### Services

Service-directory hero with equipment imagery and a direct path to the service grid. Service cards become structured rows or restrained repeated items with consistent descriptions and actions.

### About

Story-led engineering hero followed by purpose, credentials, values, and local-support content. Existing accordion content remains usable but is integrated into a denser editorial layout.

### Service Area

Geographic hero followed by coverage chips, local-response proof, and the map. The map and coverage list should feel connected rather than like separate floating sections.

### Reviews

Proof-led hero featuring the rating summary and a review action. Testimonials, trust metrics, and consultation content use compact bands with strong reading rhythm.

### Contact

Action-focused hero with phone and estimate actions. Contact methods, quote form, office details, and map appear immediately below without repeating introductory copy.

### Consultation

Decision-focused hero explaining the free consultation. The form and consultation promises follow directly, with minimal duplication of Contact.

### Service Details

Preserve the newly approved service template and photographs. Update only the hero sizing and shared interaction details needed to align it with the site-wide system.

## Content and Spacing

- Use full-width content bands with constrained inner widths.
- Keep section padding consistent and proportional to content; no decorative whitespace sections.
- Avoid nested cards and large groups of rounded containers.
- Use cards only for repeated items or genuinely framed tools, with an 8px maximum radius.
- Use lists, dividers, and alternating surface colors to organize dense information.
- Preserve existing business facts, booking flow, forms, map, service routes, and navigation behavior.

## Images and Attribution

Source unique no-person photographs from Pexels for non-service page heroes. Download optimized local copies into `src/assets/pages/` and record each photographer, source page, route, and role in `src/assets/pages/SOURCES.md`. Do not use generated imagery, hotlinked runtime images, watermarks, or embedded marketing text.

## Architecture

- Add typed page-hero metadata to a focused data module.
- Add one reusable `PageHero` component with configurable actions, image positioning, and optional trust or rating content.
- Keep route-specific content in its route module.
- Reuse shared section, booking, and business-data components where they already fit.
- Avoid unrelated navigation, form, or data-model refactors.

## Accessibility

- Maintain one `h1` per route and semantic heading order.
- Provide descriptive alt text and sufficient overlay contrast.
- Preserve visible focus styles, keyboard navigation, and 44px minimum action targets.
- Respect reduced-motion preferences for any scroll cue animation.
- Ensure long headings and button labels fit at narrow and short viewport sizes.

## Validation

- Add a data-level test requiring hero metadata and unique local images for every redesigned non-service route.
- Verify test failure before implementation and passing state after metadata is complete.
- Run lint, the full available test suite, production build, and `git diff --check`.
- Check every user-facing route for its hero image, heading, and actions in rendered output.
- Inspect representative desktop and mobile layouts for text fit, image framing, section spacing, and overlap.

## Scope Boundaries

This work changes visual composition, shared hero infrastructure, page imagery, and route layouts. It does not change form submission semantics, business contact data, routing paths, sitemap behavior, or deployment configuration.
