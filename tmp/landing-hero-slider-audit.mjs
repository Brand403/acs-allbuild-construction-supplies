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
  await page.waitForTimeout(1000);
  const heading = page.locator("main h1").first();
  const headingBefore = await heading.boundingBox();
  const activeBefore = page.locator('main section:first-child img[aria-hidden="false"]');
  if (!(await activeBefore.getAttribute("src"))?.endsWith("/hero/1.jpg")) {
    throw new Error(`${viewport.label} hero did not start on slide 1`);
  }
  await page.screenshot({ path: `output/playwright/landing-hero-${viewport.label}-1.png` });

  await page.waitForTimeout(6800);
  const activeAfter = page.locator('main section:first-child img[aria-hidden="false"]');
  if (!(await activeAfter.getAttribute("src"))?.endsWith("/hero/2.jpg")) {
    throw new Error(`${viewport.label} hero did not advance to slide 2`);
  }
  const headingAfter = await heading.boundingBox();
  if (
    !headingBefore ||
    !headingAfter ||
    headingBefore.x !== headingAfter.x ||
    headingBefore.y !== headingAfter.y
  ) {
    throw new Error(`${viewport.label} hero text moved during the image transition`);
  }
  const firstTransform = await page
    .locator('main section:first-child img[src="/hero/1.jpg"]')
    .evaluate((element) => getComputedStyle(element).transform);
  if (firstTransform === "none" || firstTransform === "matrix(1, 0, 0, 1, 0, 0)") {
    throw new Error(`${viewport.label} outgoing slide did not move vertically`);
  }
  await page.screenshot({ path: `output/playwright/landing-hero-${viewport.label}-2.png` });
  await page.close();
}

const reduced = await browser.newPage({ viewport: { width: 390, height: 844 } });
await reduced.emulateMedia({ reducedMotion: "reduce" });
await reduced.goto("http://127.0.0.1:8080/", { waitUntil: "networkidle" });
await reduced.waitForTimeout(6000);
const reducedActive = reduced.locator('main section:first-child img[aria-hidden="false"]');
if (!(await reducedActive.getAttribute("src"))?.endsWith("/hero/1.jpg")) {
  throw new Error("Reduced-motion hero advanced automatically");
}
await reduced.close();

await browser.close();
console.log("Landing hero slider audit passed");
