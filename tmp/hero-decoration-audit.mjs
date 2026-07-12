import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";

await mkdir("tmp/hero-decoration-audit", { recursive: true });
const browser = await chromium.launch({ headless: true });

for (const [name, route] of [
  ["home", "/"],
  ["service", "/services/electrical-mechanical"],
]) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto(`http://127.0.0.1:8080${route}`, { waitUntil: "networkidle" });

  const standaloneExplore = page.getByText("Explore", { exact: true });
  if ((await standaloneExplore.count()) !== 0) {
    throw new Error(`${name} still renders the Explore scroll cue`);
  }

  const heroLine = page.locator("main > section:first-child .h-px.w-8.bg-accent-warm");
  if ((await heroLine.count()) !== 0) {
    throw new Error(`${name} still renders a leading hero kicker line`);
  }

  await page.screenshot({ path: `tmp/hero-decoration-audit/${name}.png` });
  await page.close();
}

await browser.close();
