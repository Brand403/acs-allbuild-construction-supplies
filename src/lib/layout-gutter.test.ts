import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { describe, it } from "node:test";

const read = (path: string) => readFile(new URL(path, import.meta.url), "utf8");

describe("responsive site gutter", () => {
  it("defines 24px mobile, 48px tablet, and 100px desktop gutters", async () => {
    const css = await read("../styles.css");
    assert.match(css, /\.site-gutter\s*{[^}]*padding-inline:\s*24px/s);
    assert.match(css, /min-width:\s*640px[\s\S]*?\.site-gutter\s*{[^}]*padding-inline:\s*48px/s);
    assert.match(css, /min-width:\s*1024px[\s\S]*?\.site-gutter\s*{[^}]*padding-inline:\s*100px/s);
  });

  it("uses the shared gutter on every critical page frame", async () => {
    const files = await Promise.all([
      read("../components/site-header.tsx"),
      read("../components/site-footer.tsx"),
      read("../components/page-hero.tsx"),
      read("../components/page-sections.tsx"),
      read("../components/service-detail.tsx"),
      read("../components/recent-projects.tsx"),
      read("../routes/index.tsx"),
    ]);
    files.forEach((source) => assert.match(source, /site-gutter/));
  });
});
