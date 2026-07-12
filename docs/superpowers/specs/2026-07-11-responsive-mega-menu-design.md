# Responsive Mega Menu Design

## Goal

Replace the oversized header dropdowns with compact, content-driven menus that use available space efficiently and remain easy to scan, operate, and dismiss across desktop, tablet, and mobile layouts.

## Desktop Navigation

- Replace the fixed 760px panel and embedded booking card with a viewport-constrained menu whose height is determined by its content.
- Present service links in a balanced two-column grid. Each item includes its existing icon, title, and a short description without truncating important labels.
- Present company links in a compact grid using the same spacing and interaction language.
- Add a slim footer row to each menu for the view-all destination and consultation action. This keeps conversion actions visible without allowing them to dominate the menu.
- Align menus within the header container so they cannot overflow either viewport edge.
- Support pointer hover, keyboard focus, click toggling, Escape dismissal, and outside-click dismissal. Opening one menu closes the other.

## Mobile Navigation

- Keep the full-height navigation overlay, but use compact divided rows instead of individually floating navigation cards.
- Services and About remain accessible accordions with clear icons and generous touch targets.
- Accordion content uses a dense single-column list and closes when a destination is selected.
- Prevent body scrolling while the overlay is open and ensure all content remains vertically scrollable on short screens.

## Navigation CTA

- Restyle the desktop and mobile estimate actions to match the site's current CTA system: modest corner radius, solid orange fill, strong label, right-arrow icon, and consistent height and focus treatment.
- Avoid the older pill-shaped treatment and excessive shadow.

## Responsive Behavior

- Desktop mega menus appear only at the large navigation breakpoint.
- Menu width uses viewport-aware constraints and changes from two columns to one when available width is limited.
- Text must wrap without colliding with icons or actions, and no menu region should contain decorative empty space.

## Verification

- Add focused interaction tests where practical for menu state and dismissal behavior.
- Capture desktop screenshots with both mega menus open.
- Capture mobile screenshots with the drawer and each accordion open.
- Verify keyboard focus, Escape dismissal, viewport containment, route navigation, lint, tests, and production build.
