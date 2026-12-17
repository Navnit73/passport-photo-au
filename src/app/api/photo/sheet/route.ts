import { NextResponse } from "next/server";
import sharp from "sharp";

import { fetchResultImage, ResultFileError } from "@/lib/result-files";

type CompositeInput = Parameters<ReturnType<typeof sharp>["composite"]>[0];

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const SHEET_WIDTH = 1200; // 4 inches at 300 DPI
const SHEET_HEIGHT = 1800; // 6 inches at 300 DPI

function numberParam(value: string | null, fallback: number, min: number, max: number) {
  const parsed = Number(value);
  if (!Number.isFinite(parsed)) return fallback;
  return Math.max(min, Math.min(max, Math.round(parsed)));
}

/** Compose a 4x6 inch, 300 DPI print sheet with as many copies (up to four) as fit. */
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

    const gap = 42;
    const edge = 60; // keep cut marks and the footer text clear of the paper edge
    const columns = 2 * width + gap <= SHEET_WIDTH - 2 * edge ? 2 : 1;
    const rows = 2 * height + gap <= SHEET_HEIGHT - 2 * edge - 80 ? 2 : 1;
    const marginX = Math.round(
      (SHEET_WIDTH - columns * width - (columns - 1) * gap) / 2,
    );
    const marginY = Math.round(
      (SHEET_HEIGHT - rows * height - (rows - 1) * gap) / 2,
    );

    const composites: CompositeInput = [];
    for (let row = 0; row < rows; row += 1) {
      for (let column = 0; column < columns; column += 1) {
        composites.push({
          input: photo,
          left: marginX + column * (width + gap),
          top: marginY + row * (height + gap),
        });
      }
    }

    const marks = [];
    for (let row = 0; row < rows; row += 1) {
      for (let column = 0; column < columns; column += 1) {
        const x = marginX + column * (width + gap);
        const y = marginY + row * (height + gap);
        const mark = 16;
        const offset = 8;
        marks.push(
          `<path d="M${x - offset - mark} ${y - offset}H${x - offset}M${x - offset} ${y - offset - mark}V${y - offset}" />`,
          `<path d="M${x + width + offset} ${y - offset - mark}V${y - offset}H${x + width + offset + mark}" />`,
          `<path d="M${x - offset - mark} ${y + height + offset}H${x - offset}M${x - offset} ${y + height + offset}V${y + height + offset + mark}" />`,
          `<path d="M${x + width + offset} ${y + height + offset + mark}V${y + height + offset}H${x + width + offset + mark}" />`,
        );
      }
    }

    const overlay = Buffer.from(
      `<svg width="${SHEET_WIDTH}" height="${SHEET_HEIGHT}" xmlns="http://www.w3.org/2000/svg">
        <g fill="none" stroke="#1c2924" stroke-opacity="0.45" stroke-width="2">${marks.join("")}</g>
        <text x="${SHEET_WIDTH / 2}" y="${SHEET_HEIGHT - 66}" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="24" fill="#1c2924">${
          `Photo size: ${Math.round((width / 300) * 25.4)} x ${Math.round((height / 300) * 25.4)} mm`
        }</text>
        <text x="${SHEET_WIDTH / 2}" y="${SHEET_HEIGHT - 30}" text-anchor="middle" font-family="Arial, Helvetica, sans-serif" font-size="20" fill="#56645e">Print at 100% on 4 x 6 in paper • 300 DPI • passport-photo.au</text>
      </svg>`,
    );

    composites.push({ input: overlay, left: 0, top: 0 });

    const sheet = await sharp({
      create: {
        width: SHEET_WIDTH,
        height: SHEET_HEIGHT,
        channels: 3,
        background: "#ffffff",
      },
    })
      .composite(composites)
      .withMetadata({ density: 300 })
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
