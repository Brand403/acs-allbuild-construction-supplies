import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";

await mkdir("output/playwright", { recursive: true });
const browser = await chromium.launch({ headless: true });

for (const viewport of [
  { width: 390, height: 844, label: "mobile" },
  { width: 1440, height: 900, label: "desktop" },
]) {
  for (const route of ["/", "/about", "/services/electrical-mechanical"]) {
    const page = await browser.newPage({ viewport });
    await page.goto(`http://127.0.0.1:8080${route}`, { waitUntil: "networkidle" });
    const overlay = page.locator("main section").first().locator(".bg-black\\/40");
    const background = await overlay.evaluate(
      (element) => getComputedStyle(element).backgroundColor,
    );
    if (!new Set(["rgba(0, 0, 0, 0.4)", "oklab(0 0 0 / 0.4)"]).has(background)) {
      throw new Error(`${route} ${viewport.label} overlay is ${background}`);
    }
    await page.screenshot({
      path: `output/playwright/hero-overlay-${viewport.label}-${route === "/" ? "home" : route.split("/").at(-1)}.png`,
    });
    await page.close();
  }
}

await browser.close();
console.log("Hero overlay audit passed");
