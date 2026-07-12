# Facebook About Media And Find Us Design

## Objective

Use Newgen's supplied Facebook photo in the landing and About-page company sections, and add a Find Us section after the landing-page stats using Newgen's supplied Facebook reel.

## Media

- Store the full-resolution `2048x1536` Facebook photo locally as `/assets/pages/about-team-facebook.webp`.
- Store the original 22-second Facebook reel locally as `/assets/pages/find-us-facebook-reel.mp4`.
- Record both source post URLs in the page asset source documentation.
- Add a local Facebook brand mark for the section CTA.

## About Placements

- Replace the landing-page About image with the supplied photo.
- Replace the shared `AboutPanel` image used on the About page with the same photo.
- Use accurate team-focused alt text and responsive 4:3 or cover presentation without layout shift.

## Find Us Section

- Place the section directly after the landing stats/proof section.
- Use a concise Find Us heading, supporting text about field work and Facebook updates, and a CTA linking to the original reel.
- Use the official Facebook brand mark in the CTA.
- Present the vertical video with native click-to-play controls, `playsInline`, metadata-only preload, and no autoplay.
- Stack content and media on mobile; use a balanced text/video split on desktop.

## Verification

- Add source contracts for section order, local media, native controls, CTA URL, and both About image references.
- Verify local media dimensions and playback metadata.
- Inspect the section and both photo placements at 390px and 1440px.
- Run all tests, lint, production build, and `git diff --check`.
