import "server-only";

import { getDb } from "@/lib/db";
import type { ProcessMetrics, ProcessResult } from "@/lib/photo-types";

/** One processed photo. The image itself stays in Cloudinary; this holds its URLs and check results. */
export type PhotoRecord = {
  _id: string; // the provider's result_id
  country: string;
  imageUrl: string;
  previewUrl: string | null;
  dimensions: string;
  format: string;
  sizeKb: number;
  metrics: ProcessMetrics;
  /** Path of the page the photo was made on, for "New photo". */
  returnTo: string;
  createdAt: Date;
};

const photos = async () => (await getDb()).collection<PhotoRecord>("photos");

/** Path only (never "//host"), so a forged Referer can't turn "New photo" into an open redirect. */
export function safeReturnPath(referer: string | null): string {
  try {
    const { pathname } = new URL(referer ?? "");
    return pathname.startsWith("//") || pathname.startsWith("/preview/") ? "/" : pathname;
  } catch {
    return "/";
  }
}

export async function savePhotoRecord(result: ProcessResult, country: string, returnTo: string) {
  try {
    await (await photos()).insertOne({
      _id: result.result_id,
      country,
      imageUrl: result.image_url,
      previewUrl: result.preview_url ?? null,
      dimensions: result.dimensions,
      format: result.format,
      sizeKb: result.size_kb,
      metrics: result.metrics,
      returnTo,
      createdAt: new Date(),
    });
  } catch (error) {
    // The photo is already made; the preview page falls back to the Cloudinary image alone.
    console.error("photo record not saved", result.result_id, error);
  }
}

export async function getPhotoRecord(id: string): Promise<PhotoRecord | null> {
  try {
    return await (await photos()).findOne({ _id: id });
  } catch (error) {
    console.error("photo record not read", id, error);
    return null;
  }
}

export function toProcessResult(record: PhotoRecord): ProcessResult {
  return {
    status: "success",
    result_id: record._id,
    image_url: record.imageUrl,
    preview_url: record.previewUrl,
    dimensions: record.dimensions,
    format: record.format,
    size_kb: record.sizeKb,
    metrics: record.metrics,
  };
}
