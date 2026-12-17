import "server-only";

import { cache } from "react";

import type {
  ApiErrorPayload,
  AuPhotoSpec,
  CountryOption,
  ProcessResult,
} from "@/lib/photo-types";

const DEFAULT_API_BASE = "https://api.passport-photo-checker.com";
const UPSTREAM_TIMEOUT_MS = 55_000;
const SPEC_TIMEOUT_MS = 8_000;

export function getPhotoApiBase() {
  return (process.env.PHOTO_API_BASE_URL || DEFAULT_API_BASE).replace(/\/+$/, "");
}

class PhotoServiceError extends Error {
  payload: ApiErrorPayload;
  httpStatus: number;

  constructor(httpStatus: number, payload: ApiErrorPayload) {
    super(payload.error);
    this.name = "PhotoServiceError";
    this.httpStatus = httpStatus;
    this.payload = payload;
  }
}

function isAuPhotoSpec(value: unknown): value is AuPhotoSpec {
  if (!value || typeof value !== "object") return false;
  const spec = value as Partial<AuPhotoSpec>;
  return Boolean(
    spec.country &&
      spec.photo_spec &&
      spec.digital_requirements &&
      spec.face_constraints &&
      spec.pose_rules &&
      spec.background_rules &&
      spec.print_layout &&
      spec.auto_crop_config,
  );
}

/**
 * Countries API: fetch one country's passport photo configuration.
 * Read on the server only and cached, so every page shares one request.
 */
async function fetchCountrySpec(code: string): Promise<AuPhotoSpec | null> {
  try {
    const response = await fetch(`${getPhotoApiBase()}/countries/${encodeURIComponent(code)}`, {
      headers: { Accept: "application/json" },
      next: { revalidate: 43_200, tags: ["photo-spec"] },
      signal: AbortSignal.timeout(SPEC_TIMEOUT_MS),
    });

    if (!response.ok) return null;
    const data: unknown = await response.json();
    return isAuPhotoSpec(data) ? data : null;
  } catch {
    // The tool still renders; the spec card explains that the live spec is
    // temporarily unavailable. We never replace live values with hard-coded
    // document numbers.
    return null;
  }
}

export const getCountrySpec = cache(fetchCountrySpec);
export const getAustraliaSpec = cache(() => fetchCountrySpec("AU"));

const AU_FALLBACK: CountryOption[] = [{ code: "AU", name: "Australia" }];

/** Countries API: the list of countries the provider can produce a passport photo for. */
async function fetchCountries(): Promise<CountryOption[]> {
  try {
    const response = await fetch(`${getPhotoApiBase()}/countries`, {
      headers: { Accept: "application/json" },
      next: { revalidate: 43_200, tags: ["photo-countries"] },
      signal: AbortSignal.timeout(SPEC_TIMEOUT_MS),
    });
    if (!response.ok) return AU_FALLBACK;
    const data: unknown = await response.json();
    if (!Array.isArray(data)) return AU_FALLBACK;
    const list = data
      .filter(
        (item): item is { country_code: string; country_name: string } =>
          Boolean(item) &&
          typeof item.country_code === "string" &&
          /^[A-Z]{2}$/.test(item.country_code) &&
          typeof item.country_name === "string",
      )
      .map((item) => ({ code: item.country_code, name: item.country_name }))
      .sort((a, b) => a.name.localeCompare(b.name));
    return list.some((item) => item.code === "AU") ? list : AU_FALLBACK;
  } catch {
    return AU_FALLBACK;
  }
}

export const getCountries = cache(fetchCountries);

function extractDetail(body: unknown, fallback: string): string {
  if (body && typeof body === "object") {
    const value = body as {
      detail?: unknown;
      error?: unknown;
      message?: unknown;
    };
    const detail = value.detail ?? value.error ?? value.message;
    if (typeof detail === "string") return detail;
    if (Array.isArray(detail)) {
      const messages = detail
        .map((item) =>
          item && typeof item === "object" && "msg" in item
            ? String((item as { msg?: unknown }).msg ?? "")
            : "",
        )
        .filter(Boolean);
      if (messages.length) return messages.join(", ");
    }
  }
  return fallback;
}

function classifyRejection(message: string): ApiErrorPayload {
  const low = message.toLowerCase();
  if (low.includes("no face")) {
    return {
      status: "error",
      code: "no_face",
      error:
        "No face was detected. Use a sharp, front-facing photo showing your whole head, with even lighting and no objects covering your face.",
    };
  }
  if (
    low.includes("invalid image") ||
    low.includes("unsupported") ||
    low.includes("format")
  ) {
    return {
      status: "error",
      code: "invalid_image",
      error:
        "We could not read that image. Upload a JPG, PNG or HEIC photo with a clearly visible face.",
    };
  }
  return {
    status: "error",
    code: "photo_rejected",
    error:
      "The photo service could not produce a compliant result from this image. Try a clearer, front-facing portrait.",
  };
}

class PhotoClientError extends Error {
  payload: ApiErrorPayload;
  httpStatus: number;

  constructor(httpStatus: number, payload: ApiErrorPayload) {
    super(payload.error);
    this.name = "PhotoClientError";
    this.httpStatus = httpStatus;
    this.payload = payload;
  }
}

export function toPhotoServiceError(error: unknown): {
  httpStatus: number;
  payload: ApiErrorPayload;
} {
  if (error instanceof PhotoServiceError || error instanceof PhotoClientError) {
    return { httpStatus: error.httpStatus, payload: error.payload };
  }
  if (error instanceof DOMException && error.name === "TimeoutError") {
    return {
      httpStatus: 504,
      payload: {
        status: "error",
        code: "timeout",
        error:
          "The photo service took too long to respond. Please try again in a moment, or use a smaller photo.",
      },
    };
  }
  return {
    httpStatus: 502,
    payload: {
      status: "error",
      code: "service_unavailable",
      error:
        "The photo service is temporarily unavailable. Please try again shortly.",
    },
  };
}

function getApiKey(): string {
  const key = process.env.PHOTO_API_KEY;
  if (!key) {
    throw new PhotoServiceError(503, {
      status: "error",
      code: "service_unavailable",
      error:
        "Photo processing is not configured yet. Please try again later or contact support.",
    });
  }
  return key;
}

/**
 * Process API: upload a validated photo and return the result for one country.
 * The provider publishes passport configurations only, so `document_type` is
 * always `passport`. Callers must pass a country code from `getCountries()`.
 */
export async function processPhoto(
  image: Blob,
  fileName: string,
  countryCode = "AU",
): Promise<ProcessResult> {
  const key = getApiKey();
  const form = new FormData();
  form.append("image", image, fileName);
  form.append("country_code", countryCode);
  form.append("document_type", "passport");

  let response: Response;
  try {
    response = await fetch(`${getPhotoApiBase()}/process`, {
      method: "POST",
      headers: {
        "X-API-Key": key,
        Accept: "application/json",
      },
      body: form,
      cache: "no-store",
      signal: AbortSignal.timeout(UPSTREAM_TIMEOUT_MS),
    });
  } catch (error) {
    if (error instanceof DOMException && error.name === "TimeoutError") {
      throw new PhotoServiceError(504, {
        status: "error",
        code: "timeout",
        error:
          "The photo service took longer than 55 seconds. Please try again with a smaller photo.",
      });
    }
    throw new PhotoServiceError(502, {
      status: "error",
      code: "service_unavailable",
      error:
        "We could not reach the photo service. Check your connection and try again.",
    });
  }

  let body: unknown = null;
  try {
    body = await response.json();
  } catch {
    // Error responses are sometimes plain text; handled below.
  }

  if (!response.ok) {
    if (response.status === 429) {
      const retryAfter = Number(response.headers.get("retry-after"));
      throw new PhotoServiceError(429, {
        status: "error",
        code: "rate_limited",
        error:
          "The photo service is busy right now. Please wait a moment before trying again.",
        ...(Number.isFinite(retryAfter) && retryAfter > 0
          ? { retryAfterSeconds: Math.min(retryAfter, 300) }
          : {}),
      });
    }
    if (response.status === 413) {
      throw new PhotoServiceError(413, {
        status: "error",
        code: "file_too_large",
        error: "That photo is too large for processing. Try an image under 10 MB.",
      });
    }
    if (response.status >= 500) {
      throw new PhotoServiceError(502, {
        status: "error",
        code: "service_unavailable",
        error:
          "The photo service is having trouble right now. Please try again shortly.",
      });
    }
    const detail = extractDetail(body, `Request failed with status ${response.status}`);
    const classified = classifyRejection(detail);
    throw new PhotoServiceError(
      classified.code === "photo_rejected" ? 422 : 400,
      classified,
    );
  }

  const result = body as ProcessResult | null;
  if (
    !result ||
    typeof result !== "object" ||
    result.status !== "success" ||
    typeof result.image_url !== "string" ||
    typeof result.result_id !== "string" ||
    !result.metrics
  ) {
    throw new PhotoServiceError(502, {
      status: "error",
      code: "service_unavailable",
      error:
        "The photo service returned an unexpected response. Please try again.",
    });
  }

  return result;
}

export function asApiError(error: unknown): {
  httpStatus: number;
  payload: ApiErrorPayload;
} {
  return toPhotoServiceError(error);
}
