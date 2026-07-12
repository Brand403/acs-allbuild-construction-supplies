import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { closeMenu, toggleMenu } from "./header-menu-state.ts";

describe("header mega menu state", () => {
  it("opens a requested menu and closes it when requested again", () => {
    assert.equal(toggleMenu(null, "services"), "services");
    assert.equal(toggleMenu("services", "services"), null);
  });

  it("switches directly between menus", () => {
    assert.equal(toggleMenu("services", "about"), "about");
    assert.equal(toggleMenu("about", "services"), "services");
  });

  it("returns to a closed state for dismiss actions", () => {
    assert.equal(closeMenu(), null);
  });
});
