import { chromium } from "playwright";

const browser = await chromium.launch({ headless: true });
const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
await page.goto("http://127.0.0.1:8080/", { waitUntil: "networkidle" });
await page.waitForTimeout(200);

const heading = page.locator("#services h2");
const sample = async (label) => {
  const state = await heading.evaluate((element) => {
    const style = getComputedStyle(element);
    return {
      className: element.className,
      opacity: style.opacity,
      transform: style.transform,
      duration: style.transitionDuration,
      delay: style.transitionDelay,
      top: element.getBoundingClientRect().top,
    };
  });
  process.stdout.write(`${label}: ${JSON.stringify(state)}\n`);
};

await sample("before");
await page.evaluate(() =>
  window.scrollTo({ top: document.querySelector("#services").offsetTop - 500 }),
);
await sample("immediate");
await page.waitForTimeout(50);
await sample("50ms");
await page.waitForTimeout(150);
await sample("200ms");
await page.waitForTimeout(350);
await sample("550ms");

const coverage = await page.evaluate(() => {
  const textElements = [...document.querySelectorAll("main section *")].filter(
    (element) =>
      element.children.length === 0 &&
      element.textContent?.trim() &&
      !element.closest("button, nav, form") &&
      !["svg", "path"].includes(element.tagName.toLowerCase()),
  );
  const revealed = textElements.filter((element) => element.closest(".scroll-reveal"));
  return {
    total: textElements.length,
    covered: revealed.length,
    uncoveredSamples: textElements
      .filter((element) => !element.closest(".scroll-reveal"))
      .slice(0, 20)
      .map((element) => `${element.tagName}:${element.textContent.trim().slice(0, 50)}`),
  };
});
process.stdout.write(`coverage: ${JSON.stringify(coverage)}\n`);

await browser.close();
