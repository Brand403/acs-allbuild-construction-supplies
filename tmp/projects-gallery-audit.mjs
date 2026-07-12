import { chromium } from "playwright";
import { mkdir } from "node:fs/promises";

await mkdir("tmp/projects-gallery-audit", { recursive: true });
const browser = await chromium.launch({ headless: true });

for (const viewport of [
  { name: "desktop", width: 1440, height: 900 },
  { name: "mobile", width: 390, height: 844 },
]) {
  const page = await browser.newPage({ viewport });
  await page.goto("http://127.0.0.1:8080/", { waitUntil: "networkidle" });

  const gallery = page.locator("#projects");
  await gallery.scrollIntoViewIfNeeded();
  const galleryImages = gallery.locator("img");
  for (let index = 0; index < (await galleryImages.count()); index += 1) {
    await galleryImages.nth(index).scrollIntoViewIfNeeded();
  }
  const failedImages = await gallery
    .locator("img")
    .evaluateAll((images) =>
      images
        .filter((image) => !image.complete || image.naturalWidth === 0)
        .map((image) => image.src),
    );
  if (failedImages.length) throw new Error(`Failed project images: ${failedImages.join(", ")}`);

  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
  if (overflow > 0) throw new Error(`${viewport.name} horizontal overflow: ${overflow}px`);

  await gallery.screenshot({ path: `tmp/projects-gallery-audit/${viewport.name}-gallery.png` });

  await page.getByRole("button", { name: /Open project 1:/ }).click();
  const dialog = page.getByRole("dialog");
  if ((await page.locator("body").evaluate((body) => body.style.overflow)) !== "hidden") {
    throw new Error(`${viewport.name} did not lock background scrolling`);
  }
  await page.getByRole("button", { name: "View previous project" }).click();
  await dialog.getByRole("heading", { name: "Protected inverter installation" }).waitFor();
  await page.getByRole("button", { name: "View next project" }).click();
  await dialog.getByRole("heading", { name: "Multi-plane rooftop solar array" }).waitFor();
  await page.screenshot({ path: `tmp/projects-gallery-audit/${viewport.name}-lightbox.png` });
  await page.keyboard.press("Escape");
  await dialog.waitFor({ state: "detached" });
  if ((await page.locator("body").evaluate((body) => body.style.overflow)) === "hidden") {
    throw new Error(`${viewport.name} did not restore background scrolling`);
  }

  await page.close();
}

await browser.close();
