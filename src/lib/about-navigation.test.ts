import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { ABOUT_LINKS, hashTargetId } from "./about-navigation.ts";

describe("About mega-menu destinations", () => {
  it("uses client-side routes and explicit About page hashes", () => {
    const destinations = Object.fromEntries(
      ABOUT_LINKS.map((item) => [item.title, { to: item.to, hash: item.hash }]),
    );

    assert.deepEqual(destinations["About us"], { to: "/about", hash: undefined });
    assert.deepEqual(destinations["Service area"], { to: "/service-area", hash: undefined });
    assert.deepEqual(destinations["Why choose us"], { to: "/about", hash: "why-choose-us" });
    assert.deepEqual(destinations["Mission & vision"], { to: "/about", hash: "mission-vision" });
  });

  it("normalizes router hashes into DOM target IDs", () => {
    assert.equal(hashTargetId("#why-choose-us"), "why-choose-us");
    assert.equal(hashTargetId("mission-vision"), "mission-vision");
    assert.equal(hashTargetId(""), null);
  });
});
