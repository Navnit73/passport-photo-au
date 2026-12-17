import assert from "node:assert/strict";

import { layoutSheet, sizeLabel } from "../src/lib/print-sheet";

const px = (mm: number) => Math.round((mm / 25.4) * 300);
const copies = (wMm: number, hMm: number) => layoutSheet(px(wMm), px(hMm)).slots.length;

assert.equal(copies(35, 45), 8); // AU, UK, Schengen: 4 x 2 in landscape
assert.equal(copies(33, 48), 4); // China
assert.equal(copies(50.8, 50.8), 2); // US / India 2 x 2 in
assert.equal(copies(50, 70), 2); // Canada
assert.equal(layoutSheet(px(50), px(70)).width, 1800); // 2 either way: landscape wins the tie
assert.equal(layoutSheet(px(35), px(45)).width, 1800);
assert.equal(layoutSheet(px(33), px(48)).width, 1800); // 4 either way: landscape wins the tie

// Every photo sits inside the printable area, clear of the footer.
for (const [w, h] of [[35, 45], [33, 48], [50.8, 50.8], [50, 70], [25, 35]]) {
  const l = layoutSheet(px(w), px(h));
  for (const s of l.slots) {
    assert.ok(s.left >= 50 && s.top >= 50, `${w}x${h} too close to the edge`);
    assert.ok(s.left + px(w) <= l.width - 50 && s.top + px(h) <= l.footerY - 26, `${w}x${h} off the sheet`);
  }
  // Cut lines lie exactly on photo edges and never cross a photo.
  for (const cut of l.cuts) {
    const [, a, b, dir, c] = cut.match(/^M(\d+) (\d+)([HV])(\d+)$/)!.map(String);
    const [x1, y1, x2, y2] = dir === "H" ? [+a, +b, +c, +b] : [+a, +b, +a, +c];
    const onEdge = l.slots.some((s) =>
      dir === "H" ? y1 === s.top || y1 === s.top + px(h) : x1 === s.left || x1 === s.left + px(w),
    );
    assert.ok(onEdge, `${w}x${h} cut ${cut} is not on a photo edge`);
    for (const s of l.slots) {
      const inside = (x: number, y: number) =>
        x > s.left && x < s.left + px(w) && y > s.top && y < s.top + px(h);
      assert.ok(!inside((x1 + x2) / 2, (y1 + y2) / 2), `${w}x${h} cut ${cut} crosses a photo`);
    }
  }
}

assert.equal(sizeLabel(px(35), px(45)), "35 × 45 mm");
assert.equal(sizeLabel(600, 600), "50.8 × 50.8 mm (2 × 2 in)");
assert.equal(sizeLabel(px(33), px(48)), "33 × 48 mm");

console.log("print-sheet: ok");
