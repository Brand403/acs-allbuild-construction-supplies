import { chromium } from "playwright";

const browser = await chromium.launch({ headless: true });

for (const label of ["Service area", "Why choose us", "Mission & vision"]) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto("http://127.0.0.1:8080/", { waitUntil: "networkidle" });
  await page.evaluate(() => {
    window.__clientNavigationMarker = "preserved";
  });
  await page.getByRole("button", { name: "About us" }).click();
  const started = Date.now();
  await page
    .locator("#about-mega-menu")
    .getByRole("link", { name: new RegExp(`^${label}`) })
    .click();
  await page.waitForTimeout(label === "Service area" ? 250 : 1400);
  const state = await page.evaluate((targetLabel) => {
    const targetId = targetLabel === "Why choose us" ? "why-choose-us" : "mission-vision";
    const target = document.getElementById(targetId);
    return {
      url: location.href,
      scrollY,
      targetTop: target?.getBoundingClientRect().top ?? null,
      marker: window.__clientNavigationMarker,
    };
  }, label);
  if (state.marker !== "preserved") throw new Error(`${label} performed a full document reload`);
  if (label !== "Service area" && (state.targetTop === null || state.targetTop > 300)) {
    throw new Error(`${label} did not scroll to its target: ${JSON.stringify(state)}`);
  }
  process.stdout.write(`${label} ${Date.now() - started}ms ${JSON.stringify(state)}\n`);
  await page.close();
}

await browser.close();
