import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { describe, it } from "node:test";

const routes = [
  "index.tsx",
  "services.index.tsx",
  "about.tsx",
  "service-area.tsx",
  "reviews.tsx",
  "contact.tsx",
  "consultation.tsx",
];

describe("page reveal structure", () => {
  for (const route of routes) {
    it(`${route} wraps page content in main`, async () => {
      const source = await readFile(new URL(`./${route}`, import.meta.url), "utf8");
      assert.match(source, /<main id="main"(?:\s|>)/);
      assert.match(source, /<\/main>/);
    });
  }
});

it("provides a keyboard skip link to the shared main target", async () => {
  const source = await readFile(new URL("./__root.tsx", import.meta.url), "utf8");
  assert.match(source, /href="#main"/);
  assert.match(source, />\s*Skip to content\s*</);
});
