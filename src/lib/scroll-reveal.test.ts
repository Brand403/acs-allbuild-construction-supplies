import assert from "node:assert/strict";
import { describe, it } from "node:test";
import {
  EXCLUDED_REVEAL_ANCESTORS,
  REVEAL_SELECTOR,
  REVEAL_TEXT_LEAF_SELECTOR,
  revealDelay,
} from "./scroll-reveal.ts";

describe("site text reveal contract", () => {
  it("targets primary text content and explicit reveal groups inside main", () => {
    for (const selector of [
      "main h1",
      "main h2",
      "main h3",
      "main p",
      "main blockquote",
      "main figcaption",
      "main [data-reveal]",
    ]) {
      assert.ok(REVEAL_SELECTOR.includes(selector), `missing ${selector}`);
    }
    assert.doesNotMatch(REVEAL_SELECTOR, /button|nav|form|img/);
  });

  it("discovers leaf text while excluding interactive controls", () => {
    assert.equal(REVEAL_TEXT_LEAF_SELECTOR, "main section *");
    assert.match(EXCLUDED_REVEAL_ANCESTORS, /button/);
    assert.match(EXCLUDED_REVEAL_ANCESTORS, /nav/);
    assert.match(EXCLUDED_REVEAL_ANCESTORS, /form/);
    assert.doesNotMatch(EXCLUDED_REVEAL_ANCESTORS, /(^|,\s*)a(,|$)/);
  });

  it("uses a subtle stagger capped at 240 milliseconds", () => {
    assert.equal(revealDelay(0), 0);
    assert.equal(revealDelay(1), 45);
    assert.equal(revealDelay(4), 180);
    assert.equal(revealDelay(10), 240);
  });
});
