import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { PAGE_HERO_IMAGES, PAGE_HERO_KEYS } from "./page-hero-data.ts";

describe("page hero data", () => {
  test("provides unique, attributed Pexels photography for every page", () => {
    assert.deepEqual(Object.keys(PAGE_HERO_IMAGES).sort(), [...PAGE_HERO_KEYS].sort());

    const paths = PAGE_HERO_KEYS.map((key) => PAGE_HERO_IMAGES[key].src);
    assert.equal(new Set(paths).size, PAGE_HERO_KEYS.length);

    for (const key of PAGE_HERO_KEYS) {
      const image = PAGE_HERO_IMAGES[key];
      assert.match(image.src, /^\/assets\/pages\/.+\.webp$/);
      assert.ok(image.alt.length >= 20);
      assert.ok(image.photographer.length >= 2);
      assert.match(image.sourceUrl, /^https:\/\/(www\.)?pexels\.com\/photo\//);
    }
  });
});
