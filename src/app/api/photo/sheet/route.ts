import { cookies } from "next/headers";
import { NextResponse } from "next/server";

import { getPaidOrderByResultId, paidCookieName, verifyPaidToken } from "@/lib/orders";
import { getPhotoRecord } from "@/lib/photo-records";
import { clampSheetDim, renderPrintSheet } from "@/lib/print-sheet";
import { fetchResultImage, ResultFileError, resultUrlsFor } from "@/lib/result-files";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Compose a 4x6 inch, 300 DPI print sheet for a paid result. */
export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const resultId = params.get("resultId") ?? "";
  const urls = resultUrlsFor(resultId);
  if (!urls) {
    return NextResponse.json(
      { status: "error", code: "invalid_result_id", error: "Invalid photo reference." },
      { status: 400 },
    );
  }

  const order = await getPaidOrderByResultId(resultId);
  const cookieOrderId = order
    ? order.orderId
    : verifyPaidToken((await cookies()).get(paidCookieName(resultId))?.value, resultId);

  if (!order && !cookieOrderId) {
    return NextResponse.json(
      {
        status: "error",
        code: "payment_required",
        error: "Complete payment before downloading the print sheet.",
      },
      { status: 402 },
    );
  }

  const width = clampSheetDim(Number(params.get("w")), 413, 200, 1100);
  const height = clampSheetDim(Number(params.get("h")), 531, 200, 1600);

  try {
    const record = await getPhotoRecord(resultId);
    const { bytes } = await fetchResultImage(record?.imageUrl || order?.imageUrl || urls.image);
    const sheet = await renderPrintSheet(bytes, width, height);

    return new NextResponse(new Uint8Array(sheet), {
      status: 200,
      headers: {
        "Content-Type": "image/jpeg",
        "Content-Length": String(sheet.length),
        "Content-Disposition": 'attachment; filename="passport-photo-4x6-print-sheet.jpg"',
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
