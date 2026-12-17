import { NextResponse } from "next/server";
import sharp from "sharp";

import { layoutSheet, sizeLabel, SHEET_DPI } from "@/lib/print-sheet";
import { fetchResultImage, ResultFileError } from "@/lib/result-files";

type CompositeInput = Parameters<ReturnType<typeof sharp>["composite"]>[0];

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function numberParam(value: string | null, fallback: number, min: number, max: number) {
  const parsed = Number(value);
  if (!Number.isFinite(parsed)) return fallback;
  return Math.max(min, Math.min(max, Math.round(parsed)));
}

/** Compose a 4x6 inch, 300 DPI print sheet with as many copies as fit, and cut lines on every photo edge. */
export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const width = numberParam(params.get("w"), 413, 200, 1100);
  const height = numberParam(params.get("h"), 531, 200, 1600);
  const url = params.get("url");

  try {
    const { bytes } = await fetchResultImage(url);
    const photo = await sharp(bytes)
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

    const sheet = await sharp({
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

    return new NextResponse(new Uint8Array(sheet), {
      status: 200,
      headers: {
        "Content-Type": "image/jpeg",
        "Content-Length": String(sheet.length),
        "Content-Disposition":
          'attachment; filename="passport-photo-4x6-print-sheet.jpg"',
        "Cache-Control": "private, no-store",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch (error) {
    const message =
      error instanceof ResultFileError
        ? error.message
        : "The 4 x 6 print sheet could not be created. Please reprocess the photo and try again.";
    return NextResponse.json(
      { status: "error", code: "sheet_unavailable", error: message },
      { status: 400 },
    );
  }
}
