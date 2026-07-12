import { chromium } from "playwright";
import { mkdir, writeFile } from "node:fs/promises";

const urls = [
  "https://www.facebook.com/share/1DZydT1WBW/",
  "https://www.facebook.com/share/1DSPTTJL3H/",
  "https://www.facebook.com/share/1Ypj8v4yMA/",
  "https://www.facebook.com/share/1CW9j8oXfo/",
  "https://www.facebook.com/share/1DYiN3B482/",
  "https://www.facebook.com/share/1NFTgsN24S/",
];

const browser = await chromium.launch({ headless: true });
const context = await browser.newContext({ locale: "en-US" });
await mkdir("tmp/facebook-projects", { recursive: true });

for (const [index, url] of urls.entries()) {
  const page = await context.newPage();
  await page.goto(url, { waitUntil: "domcontentloaded", timeout: 30000 });
  await page.waitForTimeout(2500);
  const data = await page.evaluate(() => ({
    url: location.href,
    title: document.title,
    description: document.querySelector('meta[property="og:description"]')?.content,
    image: document.querySelector('meta[property="og:image"]')?.content,
    images: [...document.images]
      .map((image) => ({
        src: image.currentSrc || image.src,
        alt: image.alt,
        width: image.naturalWidth,
      }))
      .filter((image) => image.width > 400)
      .slice(0, 5),
  }));
  process.stdout.write(`${JSON.stringify(data)}\n`);
  if (data.images[0]?.src) {
    const response = await context.request.get(data.images[0].src);
    await writeFile(`tmp/facebook-projects/project-${index + 1}.jpg`, await response.body());
  }
  const largeImage = page.locator("img").filter({ hasNot: page.locator('[width="1"]') });
  const candidates = await largeImage.count();
  for (let imageIndex = 0; imageIndex < candidates; imageIndex += 1) {
    const image = largeImage.nth(imageIndex);
    const width = await image.evaluate((element) => element.naturalWidth);
    if (width > 400) {
      await image.screenshot({ path: `tmp/facebook-projects/project-${index + 1}.png` });
      break;
    }
  }
  await page.close();
}

await browser.close();
