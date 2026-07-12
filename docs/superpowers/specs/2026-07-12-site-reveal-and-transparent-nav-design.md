# Site Reveal and Transparent Navigation Design

## Goal

Add a restrained, reusable text reveal across every page and make the main navigation fully transparent while the page is at the top.

## Reveal Behavior

- Apply to page headings, section headings, kickers, paragraphs, blockquotes, figcaptions, and explicitly marked major text groups inside `main`.
- Reveal with opacity from `0` to `1` and vertical movement from `14px` to `0` over `500ms`.
- Stagger elements within each section in small increments capped at `240ms`.
- Trigger once when an element enters the viewport and immediately reveal content already visible on load.
- Reinitialize after client-side route changes and support content added after initial render.
- Do not animate navigation, forms, buttons, or standalone images.
- When `prefers-reduced-motion: reduce` is active, display all content immediately with no movement or transition.
- Content remains visible without JavaScript; hidden initial states are applied only after the reveal controller initializes.

## Navigation Behavior

- Keep the black contact strip unchanged.
- At `scrollY <= 16`, render the main navigation with transparent background, no blur, no border, and no shadow.
- When scrolled, the mobile drawer is open, or a desktop mega menu is active, use the existing light solid navigation state.
- Preserve readable white navigation text over page heroes in the transparent state.

## Verification

- Test reveal selectors and stagger-delay calculation as pure helpers.
- Verify top and scrolled navigation screenshots.
- Verify reveal states on the landing page and another route at desktop and mobile sizes.
- Verify reduced-motion content is immediately visible.
- Run all tests, lint, production build, and whitespace validation.
