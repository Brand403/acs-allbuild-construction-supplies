# Service Detail Page Redesign

## Goal

Redesign all four service detail pages as a cohesive, high-trust engineering experience that is easy to scan, visually specific to each service, and free of oversized empty gaps. The pages remain powered by one shared template and structured service data.

## Direction

Use an editorial engineering style: confident typography, practical information hierarchy, restrained color, and real equipment or architectural photography. The design should feel premium without becoming a magazine layout or sacrificing conversion clarity.

Each service receives two unique, no-person stock photographs from Pexels:

- A wide hero image showing the relevant system or installed environment.
- A closer technical image supporting the problem-and-solution narrative.

Images must be free to use under the Pexels license. Their source page and photographer attribution will be recorded in a project asset manifest. Images are placeholders and contain no generated imagery, visible brand conflicts, watermarks, or embedded text.

## Page Structure

1. Fixed site header.
2. Full-width service-specific hero with breadcrumb, service title, concise overview, primary booking action, and secondary phone action. A dark image treatment ensures readable copy while preserving the subject.
3. Compact trust strip communicating licensed engineering, Panay-area coverage, clear consultation, and after-sales support.
4. Overview band pairing the second image with a tightly structured problem and Newgen solution narrative.
5. Included-services section using readable rows with check icons and a compact sticky quote prompt on wide screens.
6. Connected process timeline. The layout adapts to the number of steps and avoids sparse grid rows.
7. Contextual booking panel with the current service preselected.
8. Compact related-services band with three alternatives.
9. Final conversion band and site footer.

## Responsive UX

- Desktop sections use constrained content widths and consistent vertical rhythm rather than isolated floating cards.
- Mobile stacks content in reading order, keeps actions full-width where useful, and uses stable image aspect ratios to prevent layout shift.
- Hero content leaves a visible cue for the trust strip below.
- Text lines remain comfortably readable, headings fit their containers, and no viewport-width font scaling is used.
- Sticky behavior is limited to supporting content and disabled where it would reduce mobile usability.

## Components and Data

`ServiceDetail` remains the shared page template. `ServiceDef` gains service-specific image metadata and supporting trust or outcome copy where needed. Small presentational helpers may be extracted only when they reduce complexity in the shared template.

Stock assets live under `src/assets/services/`. A source manifest beside the assets records the Pexels page, photographer, intended page, and usage role.

## Accessibility and Interaction

- Semantic heading order, sections, lists, and ordered process steps.
- Descriptive image alt text; decorative image treatments are hidden from assistive technology where appropriate.
- Visible focus states and sufficient contrast for all links and calls to action.
- Buttons and links retain usable touch targets.
- Image loading prioritizes the hero and lazily loads below-the-fold photography.

## Validation

- Add a data-level test requiring unique hero and detail assets for every service and valid attribution metadata.
- Run the focused test, full lint, and production build.
- Verify every service route at desktop and mobile widths, checking image rendering, section rhythm, text fit, navigation, and booking links.

## Scope

The work changes the shared service detail experience, service metadata, and service image assets. It does not redesign the services index, contact form behavior, global navigation architecture, or unrelated pages.
