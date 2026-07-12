import { chromium } from "playwright";

const routes = [
  "/",
  "/services/",
  "/about",
  "/service-area",
  "/reviews",
  "/contact",
  "/consultation",
  "/services/solar-design",
  "/services/solar-supply",
  "/services/aircon",
  "/services/electrical-mechanical",
];

const browser = await chromium.launch({ headless: true });

for (const route of routes) {
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto(`http://127.0.0.1:8080${route}`, { waitUntil: "domcontentloaded" });
  const heroHeading = page.locator("main h1[data-hero-reveal]");
  await heroHeading.waitFor();
  const state = await heroHeading.evaluate((element) => {
    const style = getComputedStyle(element);
    return {
      animationName: style.animationName,
      duration: style.animationDuration,
      delay: style.animationDelay,
    };
  });
  if (state.animationName !== "hero-text-reveal" || state.duration === "0s") {
    throw new Error(`${route} hero does not animate: ${JSON.stringify(state)}`);
  }
  const groups = await page.locator("main [data-hero-reveal]").count();
  if (groups < 4) throw new Error(`${route} only has ${groups} animated hero groups`);
  await page.locator("main .scroll-reveal").first().waitFor({ state: "attached" });
  const sectionReveals = await page.locator("main .scroll-reveal").count();
  if (sectionReveals === 0) throw new Error(`${route} has no section text reveals`);
  process.stdout.write(`${route} ${groups} hero groups, ${sectionReveals} section reveals\n`);
  await page.close();
}

await browser.close();
