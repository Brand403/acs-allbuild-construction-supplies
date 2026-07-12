import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";

const output = "tmp/menu-audit";
await mkdir(output, { recursive: true });

const browser = await chromium.launch({ headless: true });

for (const width of [1440, 1280]) {
  const page = await browser.newPage({ viewport: { width, height: 900 } });
  await page.goto("http://127.0.0.1:8080/about", { waitUntil: "networkidle" });

  for (const menu of ["Services", "About us"]) {
    await page.getByRole("button", { name: menu }).click();
    await page.waitForTimeout(200);
    const panel = page.locator(`#${menu === "Services" ? "services" : "about"}-mega-menu`);
    const box = await panel.boundingBox();
    if (!box || box.x < 0 || box.x + box.width > width) {
      throw new Error(`${menu} overflows at ${width}px: ${JSON.stringify(box)}`);
    }
    await page.screenshot({
      path: `${output}/desktop-${width}-${menu === "Services" ? "services" : "about"}.png`,
    });
    await page.keyboard.press("Escape");
    await panel.waitFor({ state: "hidden" });
  }

  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  if (overflow > 0) throw new Error(`Desktop overflow at ${width}px: ${overflow}px`);
  await page.close();
}

for (const height of [844, 667]) {
  const page = await browser.newPage({ viewport: { width: 390, height } });
  await page.goto("http://127.0.0.1:8080/about", { waitUntil: "networkidle" });
  await page.getByRole("button", { name: "Toggle menu" }).click();
  await page.getByRole("button", { name: "Services" }).click();
  await page.screenshot({ path: `${output}/mobile-${height}-services.png`, fullPage: false });
  await page.getByRole("button", { name: "Services" }).click();
  await page.getByRole("button", { name: "About us" }).click();
  await page.screenshot({ path: `${output}/mobile-${height}-about.png`, fullPage: false });
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  if (overflow > 0) throw new Error(`Mobile overflow at ${height}px: ${overflow}px`);
  await page.close();
}

await browser.close();
