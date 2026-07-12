import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { describe, it } from "node:test";

describe("mobile landing layout", () => {
  it("edge-aligns the mobile logo and menu while preserving the desktop grid", async () => {
    const source = await readFile(new URL("./site-header.tsx", import.meta.url), "utf8");

    assert.match(source, /flex h-20 w-full items-center justify-between[\s\S]*xl:grid/);
    assert.match(source, /xl:justify-self-center/);
    assert.match(source, /xl:inline-flex/);
  });

  it("renders the landing stats as a compact mobile 2x2 grid", async () => {
    const source = await readFile(new URL("../routes/index.tsx", import.meta.url), "utf8");

    assert.match(source, /grid grid-cols-2 border-y/);
    assert.match(source, /min-h-\d+[^"\n]*px-4[^"\n]*py-5/);
    assert.match(source, /text-3xl[^"\n]*md:text-5xl/);
  });

  it("uses a one-card mobile project slider and keeps the desktop grid", async () => {
    const source = await readFile(new URL("./recent-projects.tsx", import.meta.url), "utf8");

    assert.match(source, /aria-label="View previous project slide"/);
    assert.match(source, /aria-label="View next project slide"/);
    assert.match(source, /snap-x snap-mandatory/);
    assert.match(source, /auto-cols-\[100%\]/);
    assert.match(source, /snap-start/);
    assert.match(source, /sm:grid-cols-2[^"\n]*lg:grid-cols-3/);
  });

  it("centers the footer legal and profile links on mobile", async () => {
    const source = await readFile(new URL("./site-footer.tsx", import.meta.url), "utf8");

    assert.match(source, /text-center[^"\n]*md:text-left/);
    assert.match(source, /justify-center[^"\n]*md:justify-end/);
  });
});
