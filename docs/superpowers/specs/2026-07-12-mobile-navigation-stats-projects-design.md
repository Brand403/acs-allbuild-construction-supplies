# Mobile Navigation, Stats, And Projects Design

## Objective

Improve the landing page mobile experience without changing desktop behavior: align the logo and menu control to opposite edges, compress the stats into a 2x2 grid, and convert Recent Projects into a one-card mobile carousel.

## Mobile Navigation

- Below the desktop `xl` breakpoint, the primary header row uses two edge-aligned columns.
- The responsive logo sits at the left edge of the shared 24px mobile gutter.
- The 44px menu or close button sits at the right edge.
- The transparent top state and logo asset switching remain unchanged.
- At `xl` and above, the existing centered-logo desktop navigation remains unchanged.

## Mobile Stats

- The four proof stats render as a two-column, two-row matrix on mobile.
- Compact padding, smaller mobile values, consistent cell height, and internal dividers reduce section length.
- Tablet and desktop retain the existing responsive type growth and four-column layout.
- Trust points below the stats remain unchanged.

## Mobile Recent Projects

- Below `sm`, project cards render in a horizontal native scroll-snap track.
- One complete card occupies the mobile content width at a time.
- A compact control row above the track contains previous and next icon buttons and a zero-padded position counter.
- Arrow controls move exactly one project and wrap at both ends.
- Native touch scrolling and swiping remain available.
- Opening a project retains the existing lightbox and its navigation.
- At `sm` and above, the existing two- and three-column project grid remains unchanged.

## Accessibility

- Previous and next controls have explicit accessible names and stable 44px targets.
- The active slide counter is announced as status text without disrupting swipe interaction.
- Focus rings follow the existing palette.
- Scroll behavior respects reduced-motion preferences through instant positioning when smooth motion is disabled.

## Verification

- Add failing source and behavior contracts before implementation.
- At 390px, verify edge-aligned header controls, a 2x2 stats matrix, one full project card, working wraparound arrows, touch scrolling, and no horizontal page overflow.
- At 1440px, verify the centered desktop logo, four-column stats, and three-column project grid remain intact.
- Run the complete test suite, lint, production build, and `git diff --check`.

## Out Of Scope

- Desktop visual redesign
- Changes to project content or lightbox behavior
- Changes to hero, footer, or form layout
