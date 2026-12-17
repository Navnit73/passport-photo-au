import "server-only";

const RESULT_HOST = "res.cloudinary.com";
const RESULT_TIMEOUT_MS = 25_000;
const MAX_RESULT_BYTES = 12 * 1024 * 1024;

// The photo API stores results in this Cloudinary cloud.
const CLOUD_NAME = process.env.CLOUDINARY_CLOUD_NAME || "ddxu2wqfm";
const RESULT_BASE = `https://${RESULT_HOST}/${CLOUD_NAME}/image/upload/passport/results/`;
const RESULT_ID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

/** Provider result URLs rebuilt from a result ID (Cloudinary serves them without the version segment). */
export function resultUrlsFor(id: string) {
  if (!RESULT_ID.test(id)) return null;
  return { image: `${RESULT_BASE}${id}_photo.jpg`, preview: `${RESULT_BASE}${id}_preview.jpg` };
}

export class ResultFileError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "ResultFileError";
  }
}

/**
 * The browser only ever receives provider-hosted result URLs. This allow-list
 * stops the download/sheet routes being used as a general-purpose fetcher.
 */
export function assertAllowedResultUrl(value: string | null): URL {
  if (!value) throw new ResultFileError("Missing photo URL.");
  let url: URL;
  try {
    url = new URL(value);
  } catch {
    throw new ResultFileError("Invalid photo URL.");
  }
  if (url.protocol !== "https:" || url.hostname !== RESULT_HOST) {
    throw new ResultFileError("Unsupported photo host.");
  }
  if (!url.pathname.startsWith(`/${CLOUD_NAME}/`) || !url.pathname.includes("/passport/results/")) {
    throw new ResultFileError("Unsupported photo path.");
  }
  return url;
}

export async function fetchResultImage(rawUrl: string | null): Promise<{
  bytes: Buffer;
  contentType: string;
}> {
  const url = assertAllowedResultUrl(rawUrl);

  let response: Response;
  try {
    response = await fetch(url, {
      cache: "no-store",
      signal: AbortSignal.timeout(RESULT_TIMEOUT_MS),
    });
  } catch {
    throw new ResultFileError("Could not retrieve the processed photo.");
  }

  if (!response.ok) {
    throw new ResultFileError("The processed photo is no longer available.");
  }

  const contentType = response.headers.get("content-type") || "";
  if (!contentType.startsWith("image/")) {
    throw new ResultFileError("The processed photo was not an image.");
  }

  const declaredLength = Number(response.headers.get("content-length") || 0);
  if (declaredLength > MAX_RESULT_BYTES) {
    throw new ResultFileError("The processed photo is too large to download.");
  }

  const bytes = Buffer.from(await response.arrayBuffer());
  if (!bytes.length || bytes.length > MAX_RESULT_BYTES) {
    throw new ResultFileError("The processed photo is empty or too large.");
  }

  return { bytes, contentType };
}
