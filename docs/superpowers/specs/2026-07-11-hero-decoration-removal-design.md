# Hero Decoration Removal Design

## Goal

Simplify every page and service-detail hero by removing the bottom Explore scroll indicator and the decorative line that precedes each hero kicker.

## Scope

- Remove the Explore label, animated down arrow, and anchor from the shared `PageHero` component.
- Remove the matching Explore label, animated down arrow, and anchor from the service-detail hero.
- Remove only the short decorative line rendered before hero eyebrow text.
- Preserve the eyebrow text, its readable spacing, capitalization, and alignment.
- Preserve all `Kicker` components and decorative lines used in regular content sections below heroes.
- Remove imports and props that become unused after the hero-only elements are deleted.

## Verification

- Confirm no rendered hero contains the text `Explore` or an animated scroll arrow.
- Confirm hero eyebrow text has no preceding line on page and service-detail heroes.
- Confirm non-hero section kickers retain their current design.
- Run tests, lint, production build, and whitespace checks.
