import { test } from "node:test";
import assert from "node:assert/strict";
import { createElement } from "react";
import { renderToString } from "react-dom/server";
import { DesktopDemo } from "../components/desktop-demo";

test("server poster always includes the safe reduced-motion alternative", () => {
  const html = renderToString(createElement(DesktopDemo));
  assert.match(html, /pickup-instructions/);
  assert.match(html, /Still image/);
  assert.match(html, /Two short upward tugs/);
  assert.match(html, /Double-click to release/);
  assert.doesNotMatch(html, /transform:/);
});
