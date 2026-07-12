import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";

const browser = await chromium.launch({ headless: true });
await mkdir("output/playwright", { recursive: true });

const mobile = await browser.newPage({ viewport: { width: 390, height: 844 } });
await mobile.goto("http://127.0.0.1:8080/", { waitUntil: "networkidle" });

const logoBox = await mobile
  .locator('header a[aria-label="Newgen Engineering home"]')
  .boundingBox();
const menuBox = await mobile.getByRole("button", { name: "Toggle menu" }).boundingBox();
if (!logoBox || Math.abs(logoBox.x - 24) > 1)
  throw new Error(`Mobile logo starts at ${logoBox?.x}`);
if (!menuBox || Math.abs(menuBox.x + menuBox.width - 366) > 1) {
  throw new Error(`Mobile menu ends at ${menuBox ? menuBox.x + menuBox.width : "missing"}`);
}

const stats = mobile.locator("#proof .grid.grid-cols-2 > div");
const statBoxes = await stats.evaluateAll((elements) =>
  elements.map((element) => {
    const box = element.getBoundingClientRect();
    return { x: box.x, y: box.y, width: box.width, height: box.height };
  }),
);
if (statBoxes.length !== 4) throw new Error(`Expected four stats, received ${statBoxes.length}`);
if (statBoxes[0].x !== statBoxes[2].x || statBoxes[1].x !== statBoxes[3].x) {
  throw new Error("Stats do not form two stable columns");
}
if (statBoxes[0].y !== statBoxes[1].y || statBoxes[2].y !== statBoxes[3].y) {
  throw new Error("Stats do not form two stable rows");
}

const track = mobile.locator("#projects .snap-mandatory");
const firstSlide = track.locator("article").first();
const trackBox = await track.boundingBox();
const slideBox = await firstSlide.boundingBox();
if (!trackBox || !slideBox || Math.abs(trackBox.width - slideBox.width) > 1) {
  throw new Error(`Mobile slide width ${slideBox?.width} does not match track ${trackBox?.width}`);
}

const status = mobile.locator('#projects [role="status"]');
const previous = mobile.getByRole("button", { name: "View previous project slide" });
const next = mobile.getByRole("button", { name: "View next project slide" });
if ((await status.textContent())?.replaceAll(/\s/g, "") !== "01/06") {
  throw new Error("Project slider did not start at 01 / 06");
}
await next.click();
await mobile.waitForTimeout(700);
if ((await status.textContent())?.replaceAll(/\s/g, "") !== "02/06") {
  throw new Error("Project slider next control did not advance");
}
await previous.click();
await mobile.waitForTimeout(700);
await previous.click();
await mobile.waitForTimeout(700);
if ((await status.textContent())?.replaceAll(/\s/g, "") !== "06/06") {
  throw new Error("Project slider previous control did not wrap");
}

const overflow = await mobile.evaluate(() => document.documentElement.scrollWidth - innerWidth);
if (overflow > 0) throw new Error(`Mobile page overflows by ${overflow}px`);
const footerBottom = mobile.locator("footer > div > div").last();
const footerLegalBox = await footerBottom.locator("span").first().boundingBox();
const footerLinksBox = await footerBottom.locator("div").boundingBox();
if (
  !footerLegalBox ||
  !footerLinksBox ||
  Math.abs(footerLegalBox.x + footerLegalBox.width / 2 - 195) > 1 ||
  Math.abs(footerLinksBox.x + footerLinksBox.width / 2 - 195) > 1
) {
  throw new Error("Mobile footer bottom rows are not centered");
}
await mobile.screenshot({ path: "output/playwright/mobile-landing.png", fullPage: true });
await mobile.close();

const desktop = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await desktop.goto("http://127.0.0.1:8080/", { waitUntil: "networkidle" });
const desktopStats = await desktop
  .locator("#proof .grid.grid-cols-2 > div")
  .evaluateAll(
    (elements) => new Set(elements.map((element) => element.getBoundingClientRect().x)).size,
  );
if (desktopStats !== 4) throw new Error(`Desktop stats have ${desktopStats} columns`);
const desktopProjects = await desktop
  .locator("#projects article")
  .evaluateAll(
    (elements) => new Set(elements.map((element) => element.getBoundingClientRect().x)).size,
  );
if (desktopProjects !== 3) throw new Error(`Desktop projects have ${desktopProjects} columns`);
await desktop.close();

await browser.close();
console.log("Mobile layout audit passed");
