# Recent Projects Gallery Design

## Goal

Reduce hero heading scale for a quieter presentation and add a six-project landing-page gallery using the real Newgen project photos supplied from Facebook.

## Hero Typography

- Use a consistent `30px` mobile, `36px` tablet, and `48px` desktop heading scale in shared page and service-detail heroes.
- Preserve existing text width, weight, line-height, and responsive wrapping.

## Gallery

- Place Recent projects between Why Newgen and How it works on the landing page.
- Render six locally stored Facebook project images in a three-column desktop, two-column tablet, and one-column mobile grid.
- Use stable image aspect ratios in the grid and show each full uncropped image in the lightbox.
- Give every project a short factual title and description based only on visible equipment and work.
- Link every project to its supplied Facebook share URL and provide a Facebook action in the section header.

## Lightbox

- Open the selected project in a fixed full-screen dialog.
- Include close, previous, and next icon controls with accessible labels and tooltips.
- Wrap navigation from the first image to the last and from the last image to the first.
- Support ArrowLeft, ArrowRight, and Escape keys.
- Display the project title, description, image counter, and corresponding Facebook link.
- Lock background scrolling while open and restore it on close.

## Verification

- Test all six project records, source links, local image paths, and wraparound navigation.
- Check desktop and mobile gallery layouts and lightbox states in Chromium.
- Run tests, lint, production build, and whitespace validation.
