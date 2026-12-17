import "server-only";

const RESULT_HOST = "res.cloudinary.com";
const RESULT_TIMEOUT_MS = 25_000;
const MAX_RESULT_BYTES = 12 * 1024 * 1024;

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
  if (!url.pathname.includes("/passport/results/")) {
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
