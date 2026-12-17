import "server-only";

import sharp from "sharp";
import type { ApiErrorPayload } from "@/lib/photo-types";

export const MAX_UPLOAD_BYTES = 10 * 1024 * 1024;
const MAX_INPUT_PIXELS = 100_000_000;
const MIN_SIDE = 200;
const MAX_SIDE = 12_000;

export type ImageKind = "jpeg" | "png" | "heic";

export class UploadError extends Error {
  httpStatus: number;
  payload: ApiErrorPayload;

  constructor(httpStatus: number, code: string, message: string) {
    super(message);
    this.name = "UploadError";
    this.httpStatus = httpStatus;
    this.payload = { status: "error", code, error: message };
  }
}

export function sniffImage(buffer: Buffer): ImageKind | null {
  if (buffer.length < 12) return null;

  if (buffer[0] === 0xff && buffer[1] === 0xd8 && buffer[2] === 0xff) {
    return "jpeg";
  }

  if (
    buffer[0] === 0x89 &&
    buffer[1] === 0x50 &&
    buffer[2] === 0x4e &&
    buffer[3] === 0x47
  ) {
    return "png";
  }

  const marker = buffer.toString("ascii", 4, 8);
  if (marker === "ftyp") {
    const brand = buffer.toString("ascii", 8, 12);
    if (
      ["heic", "heix", "hevc", "hevx", "heim", "heis", "hevm", "hevs", "mif1", "msf1"].includes(
        brand,
      )
    ) {
      return "heic";
    }
  }

  return null;
}

export type PreparedImage = {
  buffer: Buffer;
  mime: string;
  fileName: string;
  width: number;
  height: number;
  convertedFromHeic: boolean;
};

async function dimensionsOf(buffer: Buffer, mime: string) {
  try {
    const metadata = await sharp(buffer, {
      limitInputPixels: MAX_INPUT_PIXELS,
      failOn: "error",
    }).metadata();
    if (!metadata.width || !metadata.height) {
      throw new Error("missing dimensions");
    }
    return { width: metadata.width, height: metadata.height };
  } catch {
    throw new UploadError(
      400,
      "invalid_image",
      `We could not read that ${mime === "image/png" ? "PNG" : "image"}. Try exporting it again as a JPG or PNG.`,
    );
  }
}

/**
 * Validate uploads by magic bytes, size and decodable dimensions. HEIC/HEIF is
 * converted server-side as a belt-and-braces fallback for browsers that did not
 * convert it before upload.
 */
export async function prepareUpload(
  file: File,
): Promise<PreparedImage> {
  if (file.size === 0) {
    throw new UploadError(400, "invalid_image", "That file is empty. Choose another photo.");
  }
  if (file.size > MAX_UPLOAD_BYTES) {
    throw new UploadError(
      413,
      "file_too_large",
      "That photo is larger than 10 MB. Choose a smaller JPG, PNG or HEIC image.",
    );
  }

  const buffer = Buffer.from(await file.arrayBuffer());
  const kind = sniffImage(buffer);
  if (!kind) {
    throw new UploadError(
      415,
      "unsupported_type",
      "That file is not a supported image. Upload a JPG, PNG or HEIC photo.",
    );
  }

  const originalName = sanitizeFileName(file.name || "passport-photo");

  if (kind === "heic") {
    let converted: Buffer;
    try {
      const { default: heicConvert } = await import("heic-convert");
      const output = await heicConvert({ buffer, format: "JPEG", quality: 0.92 });
      converted = Buffer.from(output);
    } catch {
      throw new UploadError(
        400,
        "invalid_image",
        "We could not convert that HEIC photo. In Photos, export it as JPG or take a new photo and upload the JPG.",
      );
    }
    const dimensions = await dimensionsOf(converted, "image/jpeg");
    validateDimensions(dimensions.width, dimensions.height);
    return {
      buffer: converted,
      mime: "image/jpeg",
      fileName: `${stripExtension(originalName)}.jpg`,
      width: dimensions.width,
      height: dimensions.height,
      convertedFromHeic: true,
    };
  }

  const mime = kind === "png" ? "image/png" : "image/jpeg";
  const dimensions = await dimensionsOf(buffer, mime);
  validateDimensions(dimensions.width, dimensions.height);
  return {
    buffer,
    mime,
    fileName: originalName,
    width: dimensions.width,
    height: dimensions.height,
    convertedFromHeic: false,
  };
}

function validateDimensions(width: number, height: number) {
  if (width < MIN_SIDE || height < MIN_SIDE) {
    throw new UploadError(
      400,
      "invalid_image",
      `That photo is too small (${width}x${height} px). Use a photo at least ${MIN_SIDE}x${MIN_SIDE} px.`,
    );
  }
  if (width > MAX_SIDE || height > MAX_SIDE) {
    throw new UploadError(
      400,
      "invalid_image",
      `That photo is too large (${width}x${height} px). Resize it below ${MAX_SIDE} px on each side.`,
    );
  }
}

export function sanitizeFileName(name: string) {
  const base = name.split(/[\\/]/).pop() || "passport-photo";
  const cleaned = base.replace(/[^a-zA-Z0-9._-]+/g, "-").slice(0, 100);
  return cleaned || "passport-photo";
}

function stripExtension(name: string) {
  return name.replace(/\.[a-zA-Z0-9]+$/, "") || "passport-photo";
}
