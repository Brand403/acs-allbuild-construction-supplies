# Navigation Service Area Deduplication Design

## Goal

Remove the redundant standalone Service area navigation item while preserving access through the About menu.

## Scope

- Remove Service area from the right-side desktop navigation.
- Remove the standalone Service area row from the mobile navigation drawer.
- Keep Service area inside the desktop About mega-menu and mobile About accordion.
- Keep the Service area footer link and page route unchanged.
- Renumber the remaining mobile Reviews and Contact rows consecutively.

## Verification

- Confirm the header has no standalone Service area link.
- Confirm About navigation data still includes `/service-area`.
- Verify desktop and mobile header layouts, tests, lint, and build.
