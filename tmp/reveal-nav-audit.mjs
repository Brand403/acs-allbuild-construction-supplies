import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";

await mkdir("tmp/reveal-nav-audit", { recursive: true });
const browser = await chromium.launch({ headless: true });

const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto("http://127.0.0.1:8080/", { waitUntil: "networkidle" });
await page.waitForTimeout(150);

const navigationBar = page.locator("header > div").nth(1);
const topNavigation = await navigationBar.evaluate((element) => {
  const style = getComputedStyle(element);
  return {
    background: style.backgroundColor,
    border: style.borderBottomColor,
    blur: style.backdropFilter,
  };
});
if (topNavigation.background !== "rgba(0, 0, 0, 0)") {
  throw new Error(`Top navigation is not transparent: ${JSON.stringify(topNavigation)}`);
}
await page.screenshot({ path: "tmp/reveal-nav-audit/navigation-top.png" });

const servicesHeading = page.locator("#services h2");
const beforeReveal = await servicesHeading.evaluate((element) => getComputedStyle(element).opacity);
if (beforeReveal !== "0")
  throw new Error(`Below-fold heading is visible before reveal: ${beforeReveal}`);

await servicesHeading.scrollIntoViewIfNeeded();
await page.waitForTimeout(750);
const afterReveal = await servicesHeading.evaluate((element) => getComputedStyle(element).opacity);
if (afterReveal !== "1") throw new Error(`Heading did not reveal: ${afterReveal}`);

const scrolledNavigation = await navigationBar.evaluate(
  (element) => getComputedStyle(element).backgroundColor,
);
if (scrolledNavigation === "rgba(0, 0, 0, 0)") {
  throw new Error("Scrolled navigation stayed transparent");
}
await page.screenshot({ path: "tmp/reveal-nav-audit/navigation-scrolled.png" });
await page.close();

const reducedPage = await browser.newPage({
  viewport: { width: 390, height: 844 },
  reducedMotion: "reduce",
});
await reducedPage.goto("http://127.0.0.1:8080/", { waitUntil: "networkidle" });
await reducedPage.waitForTimeout(150);
const reducedHeading = reducedPage.locator("main h1");
const reducedStyle = await reducedHeading.evaluate((element) => {
  const style = getComputedStyle(element);
  return {
    opacity: style.opacity,
    transform: style.transform,
    transition: style.transitionDuration,
  };
});
if (reducedStyle.opacity !== "1" || reducedStyle.transform !== "none") {
  throw new Error(`Reduced-motion content is animated: ${JSON.stringify(reducedStyle)}`);
}
const overflow = await reducedPage.evaluate(
  () => document.documentElement.scrollWidth - innerWidth,
);
if (overflow > 0) throw new Error(`Mobile page overflows by ${overflow}px`);
await reducedPage.screenshot({ path: "tmp/reveal-nav-audit/mobile-reduced-motion.png" });
await reducedPage.close();

await browser.close();
