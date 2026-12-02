import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";

function luminance(hex) {
  const rgb = hex
    .slice(1)
    .match(/../g)
    .map((v) => parseInt(v, 16) / 255)
    .map((v) => (v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return rgb[0] * 0.2126 + rgb[1] * 0.7152 + rgb[2] * 0.0722;
}

test("Christmas text palette meets 4.5:1 contrast on its UI surfaces", () => {
  const css = readFileSync(
    new URL("../src/styles.css", import.meta.url),
    "utf8",
  );
  const block = css.match(
    /\.polymate\[data-theme="christmas"\]\s*\{([^}]+)\}/,
  )[1];
  const colors = Object.fromEntries(
    [...block.matchAll(/--([\w-]+):\s*(#[\da-f]{6});/g)].map((m) => [
      m[1],
      m[2],
    ]),
  );
  const pairs = [];
  for (const fg of ["text", "muted", "placeholder", "accent"])
    for (const bg of ["bg", "surface", "soft", "hero"]) pairs.push([fg, bg]);
  for (const type of ["rose", "blue", "gold", "purple", "green", "slate"])
    pairs.push([type, `${type}-bg`]);
  pairs.push(
    ["#ffffff", "accent"],
    ["#ffffff", "accent-hover"],
    ["accent", "accent-soft"],
    ["green", "hero"],
    ["gold", "hero"],
    ["holiday-cream", "green"],
    ["holiday-soft", "green"],
    ["holiday-cream", "holiday-hover"],
    ["holiday-soft", "holiday-hover"],
  );
  for (const [fg, bg] of pairs) {
    const a = luminance(colors[fg] || fg),
      b = luminance(colors[bg] || bg);
    const ratio = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
    assert.ok(ratio >= 4.5, `${fg} on ${bg}: ${ratio.toFixed(2)}:1`);
  }
});
