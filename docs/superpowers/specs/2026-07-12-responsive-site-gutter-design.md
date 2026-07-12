# Responsive Site Gutter Design

## Goal

Create one consistent responsive horizontal gutter across the website: 24px on mobile, 48px on tablet, and 100px on desktop.

## Layout Contract

- Define a reusable `site-gutter` utility in global CSS.
- Use `24px` below `640px`, `48px` from `640px`, and `100px` from `1024px` upward.
- Apply the utility to the contact strip, main navigation, all hero content, top-level page sections, recent projects, service-detail sections, calls to action, and footer.
- Remove page-level `max-w-7xl` constraints so wide desktop layouts retain exactly 100px on each side instead of growing to larger centered margins.
- Preserve deliberate narrower reading widths on headings, paragraphs, forms, lightboxes, cards, and modal content.
- Preserve internal button, card, menu, form, and repeated-item padding.

## Responsive Safety

- Keep mobile gutters at 24px and tablet gutters at 48px.
- Do not alter fixed overlays or mobile drawer edge padding.
- Ensure no page gains horizontal overflow at 390px, 768px, 1440px, or 1950px.

## Verification

- Test the shared gutter values and presence on critical layout components.
- Measure rendered left and right content offsets at desktop, tablet, and mobile sizes.
- Capture landing, service-detail, and navigation screenshots.
- Run all tests, lint, production build, and whitespace validation.
