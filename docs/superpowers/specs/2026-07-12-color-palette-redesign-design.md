# Color Palette Redesign Design

## Objective

Replace the current blue, orange, near-black, and warm-paper visual language with a balanced five-color system that feels trustworthy, technical, and modern while preserving strong reading contrast across every page and responsive state.

## Approved Palette

| Role       | Color         | Hex       | Primary use                                                                               |
| ---------- | ------------- | --------- | ----------------------------------------------------------------------------------------- |
| Structural | Deep Navy     | `#1A1D5C` | Navigation, dark sections, hero foundations, strong headings, dark panels, image overlays |
| Supporting | Royal Blue    | `#2A5A9E` | Secondary actions, links, service icons, selected states, supporting borders              |
| Attention  | Electric Cyan | `#3DABDD` | Primary calls to action, focus states, active and hover emphasis, key highlights          |
| Reading    | Slate Ink     | `#111827` | Body copy and primary content text on light surfaces                                      |
| Canvas     | Frost White   | `#F8F9FA` | Main page background                                                                      |

Pure white remains available for cards, forms, popovers, mega menus, and elevated surfaces. Restrained neutral grays remain available for secondary copy, subtle dividers, disabled controls, and placeholders.

## Semantic Application

### Structural Surfaces

Deep Navy replaces the current near-black structural treatment on utility navigation, dark content bands, booking panels, mobile navigation, and other high-weight surfaces. Hero photography keeps a Deep Navy overlay so white text remains readable over varied images. Large headings on light backgrounds use Deep Navy or Slate Ink depending on visual weight.

### Interactive Hierarchy

Electric Cyan is the primary-action color throughout the site. Primary CTA buttons use Electric Cyan with Deep Navy text because that pairing is clearer than white text on cyan. Hover states darken toward Royal Blue or use a restrained cyan emphasis while maintaining readable labels.

Royal Blue is reserved for secondary buttons, text links, service icons, selected form controls, supporting borders, and lower-priority interactive emphasis. Primary and secondary actions must remain visually distinct.

### Content Surfaces

Frost White is the default site canvas. Pure white cards and form surfaces sit above it with subtle slate or Royal Blue borders. Slate Ink replaces near-black body copy. Muted gray remains limited to supporting text where its contrast remains comfortable.

### Accent Cleanup

All visible orange and amber brand treatments are removed, including CTA fills, stars, icons, counters, focus accents, logo punctuation, and hover states. Existing sky-blue and legacy brand-blue usage is remapped to Royal Blue or Electric Cyan according to interaction priority.

## Accessibility And Readability

- Body copy never uses Electric Cyan.
- Electric Cyan CTA buttons use Deep Navy labels.
- White text appears on Deep Navy or sufficiently dark image overlays, not on Electric Cyan.
- Focus rings remain clearly visible against both light and dark surfaces.
- Muted text remains dark enough for comfortable reading on Frost White and white.
- Border colors remain visible without becoming dominant.
- Selected, hover, disabled, and error states remain distinguishable without relying on color alone where existing labels, icons, or structure already provide state cues.
- Reduced-motion and responsive behavior remain unchanged.

## Implementation Scope

The migration covers:

- Global Tailwind theme tokens and semantic CSS variables
- Header, utility bar, desktop mega menus, and mobile navigation
- Shared page heroes and service-detail heroes
- Landing page sections, FAQ, recent-project gallery, and lightbox
- Services listing and all service-detail pages
- About, Reviews, Service Area, Contact, and Consultation pages
- Lead forms, booking panels, shared section components, and accordions
- Footer and server-rendered error page

Layout, typography scale, photography, animation, navigation behavior, and content remain unchanged except where a color replacement requires a contrast-safe text or hover color.

## Implementation Approach

Use a token-first migration followed by a component audit:

1. Add a failing palette contract test that checks the approved colors and rejects legacy orange theme tokens.
2. Update global semantic tokens in `src/styles.css`.
3. Replace direct legacy color utilities in shared components and routes according to semantic role.
4. Keep neutral grays only where they support hierarchy and readability.
5. Refine contrast-sensitive combinations such as cyan CTAs, dark overlays, form focus states, and muted text.

## Verification

- Palette contract test passes and proves the approved colors are present.
- Existing unit and structural tests remain green.
- ESLint completes without errors.
- Production build succeeds.
- `git diff --check` reports no whitespace errors.
- Desktop and mobile visual checks cover the landing page, one service-detail page, a light content page, desktop mega menus, mobile navigation, form states, and the project lightbox.
- Visual inspection confirms no remaining visible orange or amber brand accents and no weak text/background combinations.

## Out Of Scope

- Layout restructuring
- Typography or spacing redesign
- New imagery or illustration
- Content rewrites
- New components or interaction patterns
- Changes to routing or form submission behavior
