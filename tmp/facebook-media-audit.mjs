import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";

await mkdir("output/playwright", { recursive: true });
const browser = await chromium.launch({ headless: true });

for (const viewport of [
  { width: 390, height: 844, label: "mobile" },
  { width: 1440, height: 900, label: "desktop" },
]) {
  const page = await browser.newPage({ viewport });
  await page.goto("http://127.0.0.1:8080/", { waitUntil: "networkidle" });

  const video = page.locator('video[src="/assets/pages/find-us-facebook-reel.mp4"]');
  await video.scrollIntoViewIfNeeded();
  await page.waitForTimeout(750);
  const videoBox = await video.boundingBox();
  const expectedRatio = viewport.width < 768 ? 4 / 5 : 4 / 3;
  if (
    !videoBox ||
    Math.abs(videoBox.width / videoBox.height - expectedRatio) > 0.02 ||
    (await video.evaluate((element) => getComputedStyle(element).objectFit)) !== "contain"
  ) {
    throw new Error(`Invalid ${viewport.label} video stage: ${JSON.stringify(videoBox)}`);
  }
  const metadata = await video.evaluate((element) => ({
    controls: element.controls,
    autoplay: element.autoplay,
    paused: element.paused,
    poster: element.getAttribute("poster"),
  }));
  if (
    !metadata.controls ||
    metadata.autoplay ||
    !metadata.paused ||
    metadata.poster !== "/assets/pages/find-us-facebook-reel-poster.jpg"
  ) {
    throw new Error(`Invalid ${viewport.label} video metadata: ${JSON.stringify(metadata)}`);
  }
  const videoResponse = await page.request.get(
    "http://127.0.0.1:8080/assets/pages/find-us-facebook-reel.mp4",
    { headers: { Range: "bytes=0-1023" } },
  );
  if (videoResponse.status() !== 206 || videoResponse.headers()["content-type"] !== "video/mp4") {
    throw new Error(`${viewport.label} video asset does not support MP4 byte ranges`);
  }
  const cta = page.getByRole("link", { name: /View on Facebook/ });
  if (!(await cta.isVisible())) throw new Error(`${viewport.label} Facebook CTA is hidden`);
  await page.screenshot({
    path: `output/playwright/find-us-${viewport.label}.png`,
    fullPage: false,
  });

  const landingPhoto = page.locator('img[src="/assets/pages/about-team-facebook.jpg"]');
  await landingPhoto.scrollIntoViewIfNeeded();
  const landingNatural = await landingPhoto.evaluate((element) => [
    element.naturalWidth,
    element.naturalHeight,
  ]);
  if (landingNatural[0] !== 2048 || landingNatural[1] !== 1536) {
    throw new Error(`Landing About photo is ${landingNatural.join("x")}`);
  }

  await page.goto("http://127.0.0.1:8080/about", { waitUntil: "networkidle" });
  const aboutPhoto = page.locator('img[src="/assets/pages/about-team-facebook.jpg"]');
  await aboutPhoto.scrollIntoViewIfNeeded();
  if (!(await aboutPhoto.isVisible())) throw new Error(`${viewport.label} About photo is hidden`);
  await page.screenshot({
    path: `output/playwright/about-photo-${viewport.label}.png`,
    fullPage: false,
  });
  await page.close();
}

await browser.close();
console.log("Facebook media audit passed");
