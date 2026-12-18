import { cookies } from "next/headers";
import { NextResponse } from "next/server";

import { getPaidOrderByResultId, paidCookieName, verifyPaidToken } from "@/lib/orders";
import { getPhotoRecord } from "@/lib/photo-records";
import { fetchResultImage, ResultFileError, resultUrlsFor } from "@/lib/result-files";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Download or display the paid result image through our origin. */
export async function GET(request: Request) {
  const params = new URL(request.url).searchParams;
  const resultId = params.get("resultId") ?? "";
  const inline = params.get("inline") === "1";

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
        error: "Complete payment before downloading this photo.",
      },
      { status: 402 },
    );
  }

  try {
    const record = await getPhotoRecord(resultId);
    const { bytes, contentType } = await fetchResultImage(
      record?.imageUrl || order?.imageUrl || urls.image,
    );
    const fileCountry = (record?.country || order?.countryCode || "au").toLowerCase();
    return new NextResponse(new Uint8Array(bytes), {
      status: 200,
      headers: {
        "Content-Type": contentType.startsWith("image/jpeg") ? "image/jpeg" : contentType,
        "Content-Length": String(bytes.length),
        "Content-Disposition": inline
          ? "inline"
          : `attachment; filename="passport-photo-${fileCountry}.jpg"`,
        "Cache-Control": "private, no-store",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch (error) {
    const message =
      error instanceof ResultFileError
        ? error.message
        : "The processed photo could not be downloaded.";
    return NextResponse.json(
      { status: "error", code: "download_unavailable", error: message },
      { status: 400 },
    );
  }
}
