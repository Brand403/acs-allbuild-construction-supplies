import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";

const base = "http://127.0.0.1:8080";
const rgb = {
  navy: "rgb(26, 29, 92)",
  cyan: "rgb(61, 171, 221)",
  frost: "rgb(248, 249, 250)",
};

await mkdir("tmp/palette-audit", { recursive: true });
const browser = await chromium.launch({ headless: true });

async function assertColor(locator, property, expected, label) {
  const actual = await locator.evaluate(
    (element, name) => getComputedStyle(element)[name],
    property,
  );
  if (actual !== expected) throw new Error(`${label}: expected ${expected}, received ${actual}`);
}

for (const route of ["/", "/services/electrical-mechanical", "/contact"]) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto(`${base}${route}`, { waitUntil: "networkidle" });
  await assertColor(page.locator("body"), "backgroundColor", rgb.frost, `${route} canvas`);
  const cta = page.locator("main .bg-accent-warm").first();
  await assertColor(cta, "backgroundColor", rgb.cyan, `${route} primary CTA background`);
  await assertColor(cta, "color", rgb.navy, `${route} primary CTA label`);
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  if (overflow > 0) throw new Error(`${route} overflows by ${overflow}px`);
  await page.screenshot({
    path: `tmp/palette-audit/${route === "/" ? "home" : route.split("/").at(-1)}-desktop.png`,
    fullPage: false,
  });
  await page.close();
}

const desktop = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await desktop.goto(base, { waitUntil: "networkidle" });
const utilityBar = desktop.locator("header > div").first();
const topLogo = desktop.locator('header img[src="/logo/ontop.png"]');
const scrolledLogo = desktop.locator('header img[src="/logo/down.png"]');
await assertColor(topLogo, "opacity", "1", "top logo visibility");
await assertColor(scrolledLogo, "opacity", "0", "scrolled logo initial visibility");
const topLogoBox = await topLogo.boundingBox();
await assertColor(utilityBar, "backgroundColor", "rgba(0, 0, 0, 0)", "top utility bar");
await desktop.evaluate(() => window.scrollTo(0, 200));
await desktop.waitForTimeout(1000);
await assertColor(topLogo, "opacity", "0", "top logo scrolled visibility");
await assertColor(scrolledLogo, "opacity", "1", "scrolled logo visibility");
const scrolledLogoBox = await scrolledLogo.boundingBox();
if (
  !topLogoBox ||
  !scrolledLogoBox ||
  topLogoBox.width !== scrolledLogoBox.width ||
  topLogoBox.height !== scrolledLogoBox.height
) {
  throw new Error("Logo variants do not share stable dimensions");
}
await assertColor(utilityBar, "backgroundColor", rgb.navy, "scrolled utility bar");
await desktop.evaluate(() => window.scrollTo(0, 0));
await desktop.waitForTimeout(1000);
await desktop.getByRole("button", { name: "About us" }).click();
await desktop.waitForTimeout(250);
const desktopServiceArea = desktop
  .locator("#about-mega-menu")
  .getByRole("link", { name: /Service area/ });
if (!(await desktopServiceArea.isVisible()))
  throw new Error("Desktop About menu lost Service area");
await desktop.screenshot({ path: "tmp/palette-audit/about-menu-desktop.png" });
await desktop.close();

const mobile = await browser.newPage({ viewport: { width: 390, height: 844 } });
await mobile.goto(base, { waitUntil: "networkidle" });
await mobile.getByRole("button", { name: "Toggle menu" }).click();
await mobile.getByRole("button", { name: "About us" }).click();
const mobileServiceArea = mobile
  .locator("nav")
  .getByRole("link", { name: "Service area", exact: true });
if (!(await mobileServiceArea.isVisible())) throw new Error("Mobile About menu lost Service area");
await mobile.screenshot({ path: "tmp/palette-audit/navigation-mobile.png", fullPage: false });
await mobile.close();

await browser.close();
console.log("Palette browser audit passed");
