import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";

const viewports = [
  { width: 390, height: 844, gutter: 24 },
  { width: 768, height: 900, gutter: 48 },
  { width: 1440, height: 900, gutter: 100 },
  { width: 1950, height: 1000, gutter: 100 },
];

await mkdir("tmp/site-gutter-audit", { recursive: true });
const browser = await chromium.launch({ headless: true });

for (const viewport of viewports) {
  for (const route of ["/", "/services/electrical-mechanical"]) {
    const page = await browser.newPage({ viewport });
    await page.goto(`http://127.0.0.1:8080${route}`, { waitUntil: "networkidle" });

    const heroHeading = page.locator("main h1");
    const heroBox = await heroHeading.boundingBox();
    if (!heroBox || Math.abs(heroBox.x - viewport.gutter) > 1) {
      throw new Error(
        `${route} at ${viewport.width}px has hero gutter ${heroBox?.x}, expected ${viewport.gutter}`,
      );
    }

    const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
    if (overflow > 0) throw new Error(`${route} overflows by ${overflow}px at ${viewport.width}px`);

    if (route === "/") {
      const headerFrame = page.locator("header > div").nth(1).locator(":scope > div");
      const headerBox = await headerFrame.boundingBox();
      if (!headerBox || Math.abs(headerBox.x - viewport.gutter) > 1) {
        throw new Error(`Header gutter is ${headerBox?.x}, expected ${viewport.gutter}`);
      }
      await page.screenshot({
        path: `tmp/site-gutter-audit/landing-${viewport.width}.png`,
        fullPage: false,
      });
    }

    await page.close();
  }
}

await browser.close();
