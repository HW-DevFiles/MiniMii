import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, statSync } from "node:fs";
import { characters, outfits, filterPlugins, previewAsset } from "../lib/catalog";

test("Figma character assets exist for every catalog entry", () => {
  for (const asset of new Set([...characters.map(item => item.asset), ...outfits.map(item => item.asset)])) {
    const path = `public/characters/${asset}.png`;
    assert.ok(existsSync(path), path);
    assert.ok(statSync(path).size > 1000, path);
  }
});
test("Firstmate and Mags retain their identities when outfit art is unavailable", () => {
  for (const outfit of outfits) {
    assert.equal(previewAsset("firstmate", outfit.id).asset, "firstmate");
    assert.equal(previewAsset("mags", outfit.id).asset, "mags");
  }
  assert.equal(previewAsset("firstmate", "navy").exact, true);
  assert.equal(previewAsset("firstmate", "flight").exact, false);
  assert.equal(previewAsset("mags", "varsity").exact, true);
  assert.equal(previewAsset("mags", "original").exact, false);
  assert.equal(previewAsset("cyrus", "flight").asset, "flight");
});
test("plugin search combines purpose and category without inventing results", () => {
  assert.equal(filterPlugins("  QUIET  ", "All")[0]?.id, "focus");
  assert.deepEqual(filterPlugins("quiet", "Conversation"), []);
  assert.equal(filterPlugins("", "Conversation")[0]?.id, "openclaw");
  assert.deepEqual(filterPlugins("missing", "All"), []);
});
