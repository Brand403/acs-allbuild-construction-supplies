import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { describe, it } from "node:test";
import { ABOUT_LINKS } from "../lib/about-navigation.ts";

describe("site header navigation", () => {
  it("keeps Service area in About without standalone desktop or mobile entries", async () => {
    const source = await readFile(new URL("./site-header.tsx", import.meta.url), "utf8");
    assert.doesNotMatch(source, /<Link to="\/service-area"/);
    assert.doesNotMatch(source, /label="Service area"/);
    assert.ok(
      ABOUT_LINKS.some((item) => item.title === "Service area" && item.to === "/service-area"),
    );
  });

  it("keeps both header bars transparent at the top of the page", async () => {
    const source = await readFile(new URL("./site-header.tsx", import.meta.url), "utf8");

    assert.doesNotMatch(
      source,
      /site-gutter border-b border-white\/10 bg-zinc-950 py-2 text-white/,
    );
    assert.match(
      source,
      /headerSolid[\s\S]*?bg-zinc-950[\s\S]*?bg-transparent[\s\S]*?headerSolid[\s\S]*?bg-paper\/92[\s\S]*?bg-transparent/,
    );
  });

  it("switches between the supplied top and scrolled logo assets", async () => {
    const source = await readFile(new URL("./site-header.tsx", import.meta.url), "utf8");

    assert.match(source, /src="\/logo\/ontop\.webp"/);
    assert.match(source, /src="\/logo\/down\.webp"/);
    assert.match(source, /headerSolid\s*\?\s*"opacity-0"\s*:\s*"opacity-100"/);
    assert.match(source, /headerSolid\s*\?\s*"opacity-100"\s*:\s*"opacity-0"/);
    assert.match(source, /alt="Newgen Engineering"/);
    assert.doesNotMatch(source, /Newgen<span/);
  });
});
