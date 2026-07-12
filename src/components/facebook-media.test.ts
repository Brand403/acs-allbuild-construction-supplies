import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { describe, it } from "node:test";

describe("Facebook-sourced company media", () => {
  it("uses the supplied team photo in both About placements", async () => {
    const [landing, aboutPanel] = await Promise.all([
      readFile(new URL("../routes/index.tsx", import.meta.url), "utf8"),
      readFile(new URL("./about-accordion.tsx", import.meta.url), "utf8"),
    ]);

    assert.match(landing, /src="\/assets\/pages\/about-team-facebook\.webp"/);
    assert.match(aboutPanel, /src="\/assets\/pages\/about-team-facebook\.webp"/);
  });

  it("renders the local reel as a controlled click-to-play video with Facebook CTA", async () => {
    const source = await readFile(new URL("./find-us.tsx", import.meta.url), "utf8");

    assert.match(source, /src="\/assets\/pages\/find-us-facebook-reel\.mp4"/);
    assert.match(source, /poster="\/assets\/pages\/find-us-facebook-reel-poster\.webp"/);
    assert.match(source, /controls/);
    assert.match(source, /playsInline/);
    assert.match(source, /preload="metadata"/);
    assert.doesNotMatch(source, /autoPlay/);
    assert.match(source, /href="https:\/\/www\.facebook\.com\/share\/r\/1DTA7kctMn\/"/);
    assert.match(source, /src="\/logo\/facebook\.svg"/);
    assert.equal((source.match(/<a(?:\s|>)/g) ?? []).length, 1);
  });

  it("places Find Us immediately after the landing proof section", async () => {
    const source = await readFile(new URL("../routes/index.tsx", import.meta.url), "utf8");
    const proofEnd = source.indexOf("</section>", source.indexOf('id="proof"'));
    const findUs = source.indexOf("<FindUs />");
    const services = source.indexOf('id="services"');

    assert.ok(proofEnd !== -1 && proofEnd < findUs && findUs < services);
  });

  it("uses a wide uncropped responsive video stage", async () => {
    const source = await readFile(new URL("./find-us.tsx", import.meta.url), "utf8");

    assert.match(source, /aspect-\[4\/5\][^"\n]*md:aspect-\[4\/3\]/);
    assert.match(source, /object-contain/);
    assert.doesNotMatch(source, /max-w-sm/);
    assert.doesNotMatch(source, /object-cover/);
  });
});
