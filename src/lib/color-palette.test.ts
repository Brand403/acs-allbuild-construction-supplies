import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const styles = readFileSync(new URL("../styles.css", import.meta.url), "utf8");

test("defines the approved Newgen color system through semantic tokens", () => {
  assert.match(styles, /--color-navy:\s*#1a1d5c;/i);
  assert.match(styles, /--color-brand:\s*#2a5a9e;/i);
  assert.match(styles, /--color-brand-secondary:\s*#2a5a9e;/i);
  assert.match(styles, /--color-accent-warm:\s*#3dabdd;/i);
  assert.match(styles, /--color-ink:\s*#111827;/i);
  assert.match(styles, /--color-paper:\s*#f8f9fa;/i);
});

test("uses readable semantic foreground and focus colors", () => {
  assert.match(styles, /--primary:\s*#2a5a9e;/i);
  assert.match(styles, /--accent:\s*#3dabdd;/i);
  assert.match(styles, /--accent-foreground:\s*#1a1d5c;/i);
  assert.match(styles, /--ring:\s*#3dabdd;/i);
});

test("removes the previous orange theme accent", () => {
  assert.doesNotMatch(styles, /#d97706/i);
});
