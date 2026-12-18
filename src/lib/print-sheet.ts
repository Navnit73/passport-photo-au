/** Layout for a 4 x 6 inch, 300 DPI print sheet: photos edge to edge, one dashed cut line per shared edge. */
import sharp from "sharp";

type CompositeInput = Parameters<ReturnType<typeof sharp>["composite"]>[0];

export const SHEET_DPI = 300;
const SHEET_SHORT = 1200; // 4 in
const SHEET_LONG = 1800; // 6 in
const EDGE = 60; // ~5 mm: most printers cannot print closer to the edge; the footer sits in the bottom margin

export type SheetLayout = {
  width: number;
  height: number;
  columns: number;
  rows: number;
  slots: { left: number; top: number }[];
  /** SVG path data, one full-length line per cut, each exactly on a photo edge. */
  cuts: string[];
  /** Baseline for the footer text, centred in the bottom margin. */
  footerY: number;
};

function fit(sheetW: number, sheetH: number, photoW: number, photoH: number) {
  const columns = Math.floor((sheetW - 2 * EDGE) / photoW);
  const rows = Math.floor((sheetH - 2 * EDGE) / photoH);
  return { sheetW, sheetH, columns: Math.max(0, columns), rows: Math.max(0, rows) };
}

/** Picks portrait or landscape 4 x 6, whichever fits more copies (landscape on a tie, like most print sheets). */
export function layoutSheet(photoW: number, photoH: number): SheetLayout {
  const portrait = fit(SHEET_SHORT, SHEET_LONG, photoW, photoH);
  const landscape = fit(SHEET_LONG, SHEET_SHORT, photoW, photoH);
  const best =
    landscape.columns * landscape.rows >= portrait.columns * portrait.rows ? landscape : portrait;
  const columns = Math.max(1, best.columns);
  const rows = Math.max(1, best.rows);
  const { sheetW: width, sheetH: height } = best;

  const gridW = columns * photoW;
  const gridH = rows * photoH;
  const left = Math.max(0, Math.round((width - gridW) / 2));
  const top = Math.max(0, Math.round((height - gridH) / 2));
  const right = left + gridW;
  const bottom = top + gridH;

  const slots = Array.from({ length: rows }, (_, r) =>
    Array.from({ length: columns }, (_, c) => ({ left: left + c * photoW, top: top + r * photoH })),
  ).flat();

  const cuts = [
    ...Array.from({ length: rows + 1 }, (_, r) => `M${left} ${top + r * photoH}H${right}`),
    ...Array.from({ length: columns + 1 }, (_, c) => `M${left + c * photoW} ${top}V${bottom}`),
  ];

  return { width, height, columns, rows, slots, cuts, footerY: Math.round((bottom + height) / 2 + 9) };
}

const trim = (n: number) => String(Math.round(n * 10) / 10);

/** "35 × 45 mm", or "50.8 × 50.8 mm (2 × 2 in)" when the size is a whole quarter inch. */
export function sizeLabel(photoW: number, photoH: number) {
  const mm = `${trim((photoW / SHEET_DPI) * 25.4)} × ${trim((photoH / SHEET_DPI) * 25.4)} mm`;
  const wIn = photoW / SHEET_DPI;
  const hIn = photoH / SHEET_DPI;
  const quarter = (n: number) => Math.abs(n * 4 - Math.round(n * 4)) < 0.02;
  return quarter(wIn) && quarter(hIn) ? `${mm} (${trim(wIn)} × ${trim(hIn)} in)` : mm;
}

export function clampSheetDim(value: number, fallback: number, min: number, max: number) {
  if (!Number.isFinite(value)) return fallback;
  return Math.max(min, Math.min(max, Math.round(value)));
}

/** Compose a 4x6 inch, 300 DPI print sheet JPEG with cut guides on every photo edge. */
export async function renderPrintSheet(
  photoBytes: Buffer,
  rawWidth: number,
  rawHeight: number,
): Promise<Buffer> {
  const width = clampSheetDim(rawWidth, 413, 200, 1100);
  const height = clampSheetDim(rawHeight, 531, 200, 1600);

  const photo = await sharp(photoBytes)
    .resize(width, height, { fit: "cover" })
    .jpeg({ quality: 95 })
    .toBuffer();

  const layout = layoutSheet(width, height);
  const composites: CompositeInput = layout.slots.map((slot) => ({ input: photo, ...slot }));

  const overlay = Buffer.from(
    `<svg width="${layout.width}" height="${layout.height}" xmlns="http://www.w3.org/2000/svg">
      <g fill="none" stroke="#A3ABBD" stroke-width="2" stroke-dasharray="8 6"><path d="${layout.cuts.join("")}" /></g>
      <text x="${layout.width / 2}" y="${layout.footerY}" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="26" fill="#8A93A6">4 × 6 in (10 × 15 cm) · 300 DPI · ${sizeLabel(width, height)} (${layout.slots.length} ${layout.slots.length === 1 ? "photo" : "photos"}) · Print at 100% scale</text>
    </svg>`,
  );

  composites.push({ input: overlay, left: 0, top: 0 });

  return sharp({
    create: {
      width: layout.width,
      height: layout.height,
      channels: 3,
      background: "#ffffff",
    },
  })
    .composite(composites)
    .withMetadata({ density: SHEET_DPI })
    .jpeg({ quality: 95 })
    .toBuffer();
}
