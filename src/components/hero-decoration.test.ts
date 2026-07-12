import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { describe, it } from "node:test";

const readSource = (path: string) => readFile(new URL(path, import.meta.url), "utf8");

describe("hero decorations", () => {
  it("omits scroll cues and leading lines from both hero implementations", async () => {
    const [pageHero, serviceDetail] = await Promise.all([
      readSource("./page-hero.tsx"),
      readSource("./service-detail.tsx"),
    ]);

    for (const source of [pageHero, serviceDetail]) {
      assert.doesNotMatch(source, />\s*Explore\s*</);
      assert.doesNotMatch(source, /ArrowDown/);
      assert.doesNotMatch(source, /h-px w-8 bg-accent-warm/);
    }
  });

  it("preserves the line used by regular section kickers", async () => {
    const pageSections = await readSource("./page-sections.tsx");
    assert.match(pageSections, /h-8 w-px bg-accent-warm/);
  });

  it("uses the minimalist heading scale in both hero implementations", async () => {
    const [pageHero, serviceDetail] = await Promise.all([
      readSource("./page-hero.tsx"),
      readSource("./service-detail.tsx"),
    ]);

    for (const source of [pageHero, serviceDetail]) {
      assert.match(source, /text-3xl[^"\n]*md:text-4xl[^"\n]*lg:text-5xl/);
      assert.doesNotMatch(source, /md:text-6xl lg:text-7xl/);
    }
  });

  it("marks hero text for an explicit entrance animation", async () => {
    const [pageHero, serviceDetail] = await Promise.all([
      readSource("./page-hero.tsx"),
      readSource("./service-detail.tsx"),
    ]);

    for (const source of [pageHero, serviceDetail]) {
      assert.ok((source.match(/data-hero-reveal/g) ?? []).length >= 3);
      assert.ok((source.match(/hero-reveal/g) ?? []).length >= 3);
    }
  });

  it("does not render stock-photo attribution labels over service media", async () => {
    const serviceDetail = await readSource("./service-detail.tsx");

    assert.doesNotMatch(serviceDetail, /Photo:/);
    assert.doesNotMatch(serviceDetail, /<figcaption/);
  });

  it("supports a reduced-motion-aware vertical landing hero slideshow", async () => {
    const [pageHero, landing] = await Promise.all([
      readSource("./page-hero.tsx"),
      readSource("../routes/index.tsx"),
    ]);

    for (const path of ["/hero/1.webp", "/hero/2.webp", "/hero/3.webp"]) {
      assert.match(landing, new RegExp(path.replaceAll("/", "\\/")));
    }
    assert.match(pageHero, /images\?: readonly PageHeroImage\[\]/);
    assert.match(pageHero, /setInterval/);
    assert.match(pageHero, /prefers-reduced-motion: reduce/);
    assert.match(pageHero, /translateY\(-100%\)/);
    assert.match(pageHero, /translateY\(100%\)/);
  });

  it("uses one uniform 40 percent dark overlay on every hero", async () => {
    const [pageHero, serviceDetail] = await Promise.all([
      readSource("./page-hero.tsx"),
      readSource("./service-detail.tsx"),
    ]);

    for (const source of [pageHero, serviceDetail]) {
      assert.doesNotMatch(source, /linear-gradient/);
      assert.match(source, /absolute inset-0 -z-10 bg-black\/40/);
    }
  });
});
