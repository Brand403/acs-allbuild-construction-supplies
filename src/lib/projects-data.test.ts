import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { PROJECTS, nextProjectIndex, previousProjectIndex } from "./projects-data.ts";

describe("recent project data", () => {
  it("provides six unique local images with descriptions and Facebook sources", () => {
    assert.equal(PROJECTS.length, 6);
    assert.equal(new Set(PROJECTS.map((project) => project.image)).size, 6);

    for (const project of PROJECTS) {
      assert.match(project.image, /^\/assets\/projects\/project-[1-6]\.webp$/);
      assert.match(project.facebookUrl, /^https:\/\/www\.facebook\.com\/share\//);
      assert.ok(project.title.length > 8);
      assert.ok(project.description.length > 20);
      assert.ok(project.alt.length > 20);
    }
  });

  it("wraps previous and next navigation at both ends", () => {
    assert.equal(previousProjectIndex(0, 6), 5);
    assert.equal(previousProjectIndex(3, 6), 2);
    assert.equal(nextProjectIndex(5, 6), 0);
    assert.equal(nextProjectIndex(2, 6), 3);
  });
});
