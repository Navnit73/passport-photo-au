import { NextResponse } from "next/server";

import { prepareUpload, UploadError } from "@/lib/image-validation";
import { asApiError, getCountries, getCountrySpec, processPhoto } from "@/lib/photo-api";
import { safeReturnPath, savePhotoRecord } from "@/lib/photo-records";

export const runtime = "nodejs";
export const maxDuration = 60;
export const dynamic = "force-dynamic";

/**
 * Server-only proxy for the Process API.
 * The browser sends an image here; the provider API key never leaves the server.
 */
export async function POST(request: Request) {
  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return NextResponse.json(
      {
        status: "error",
        code: "invalid_request",
        error: "Upload a JPG, PNG or HEIC photo using the form.",
      },
      { status: 400 },
    );
  }

  const image = form.get("image") ?? form.get("file");
  if (!(image instanceof File)) {
    return NextResponse.json(
      {
        status: "error",
        code: "missing_image",
        error: "No photo was included. Choose a JPG, PNG or HEIC image.",
      },
      { status: 400 },
    );
  }

  const requested = String(form.get("country_code") ?? "AU").toUpperCase();
  const countries = await getCountries();
  if (!countries.some((country) => country.code === requested)) {
    return NextResponse.json(
      {
        status: "error",
        code: "invalid_country",
        error: "That country is not supported. Choose a country from the list.",
      },
      { status: 400 },
    );
  }

  try {
    const prepared = await prepareUpload(image);

    const [result, spec] = await Promise.all([
      processPhoto(
        new Blob([new Uint8Array(prepared.buffer)], { type: prepared.mime }),
        prepared.fileName,
        requested,
      ),
      getCountrySpec(requested),
    ]);
    // Saved before replying: the browser goes straight to /preview/<id>, which reads this record.
    await savePhotoRecord(
      result,
      requested,
      safeReturnPath(request.headers.get("referer")),
    );

    return NextResponse.json({ ...result, spec }, {
      status: 200,
      headers: {
        "Cache-Control": "no-store, max-age=0",
        "X-Content-Type-Options": "nosniff",
      },
    });
  } catch (error) {
    if (error instanceof UploadError) {
      return NextResponse.json(error.payload, {
        status: error.httpStatus,
        headers: { "Cache-Control": "no-store" },
      });
    }

    const mapped = asApiError(error);
    const headers: Record<string, string> = {
      "Cache-Control": "no-store",
    };
    if (mapped.payload.retryAfterSeconds) {
      headers["Retry-After"] = String(mapped.payload.retryAfterSeconds);
    }
    return NextResponse.json(mapped.payload, {
      status: mapped.httpStatus,
      headers,
    });
  }
}
