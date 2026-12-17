import { NextResponse } from "next/server";

import { fetchResultImage, ResultFileError } from "@/lib/result-files";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Download the provider-hosted result through our origin. */
export async function GET(request: Request) {
  const url = new URL(request.url).searchParams.get("url");
  try {
    const { bytes, contentType } = await fetchResultImage(url);
    return new NextResponse(new Uint8Array(bytes), {
      status: 200,
      headers: {
        "Content-Type": contentType.startsWith("image/jpeg") ? "image/jpeg" : contentType,
        "Content-Length": String(bytes.length),
        "Content-Disposition": 'attachment; filename="passport-photo-au.jpg"',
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
