import type { AuPhotoSpec, ProcessResult } from "@/lib/photo-types";

export type CheckStatus = "pass" | "review" | "fail";

export type ComplianceCheck = {
  label: string;
  value: string;
  status: CheckStatus;
  detail?: string;
};

export type ComplianceSummary = {
  checks: ComplianceCheck[];
  passed: number;
  review: number;
  failed: number;
  headline: string;
  tone: "ready" | "review" | "failed";
};

function toStatus(ok: boolean): CheckStatus {
  return ok ? "pass" : "review";
}

function comma(value: number) {
  return new Intl.NumberFormat("en-AU", { maximumFractionDigits: 1 }).format(value);
}

function parseDimensions(value: string) {
  const match = value.toLowerCase().match(/^(\d+)\s*x\s*(\d+)$/);
  return match ? { width: Number(match[1]), height: Number(match[2]) } : null;
}

/**
 * Build a transparent checklist from the Process API metrics and the live
 * Countries API specification. This is deliberately not presented as an
 * issuing authority's decision.
 */
export function buildComplianceSummary(
  spec: AuPhotoSpec | null,
  result: ProcessResult,
): ComplianceSummary {
  const checks: ComplianceCheck[] = [];
  const metrics = result.metrics;

  checks.push({
    label: "Face found",
    value: "Yes",
    status: "pass",
    detail: "The engine completed a face-based crop.",
  });

  if (spec) {
    const target = spec.digital_requirements.required_resolution_px;
    const actual = parseDimensions(result.dimensions);
    const dimensionsMatch =
      actual !== null && actual.width === target.width && actual.height === target.height;
    checks.push({
      label: "Output size",
      value: `${result.dimensions.replace("x", " × ")} px`,
      status: dimensionsMatch ? "pass" : "fail",
      detail: dimensionsMatch
        ? `Matches the required ${target.width} × ${target.height} px.`
        : `The configured target is ${target.width} × ${target.height} px. Reprocess to correct it.`,
    });

    const head = spec.face_constraints.head_height_pct;
    checks.push({
      label: "Head height",
      value: `${comma(metrics.head_height_pct)}%`,
      status: toStatus(metrics.head_height_pct >= head.min && metrics.head_height_pct <= head.max),
      detail: `Target: ${head.min}–${head.max}% of the photo height.`,
    });

    const eye = spec.face_constraints.eye_position.from_bottom_pct;
    checks.push({
      label: "Eye line",
      value: `${comma(metrics.eye_position_pct)}%`,
      status: toStatus(metrics.eye_position_pct >= eye.min && metrics.eye_position_pct <= eye.max),
      detail: `Target: ${eye.min}–${eye.max}% from the bottom edge.`,
    });

    const top = spec.face_constraints.top_margin_pct;
    checks.push({
      label: "Top margin",
      value: `${comma(metrics.top_margin_pct)}%`,
      status: toStatus(metrics.top_margin_pct >= top.min),
      detail: `Minimum: ${top.min}% above the head.${
        typeof top.recommended === "number" ? ` Recommended: ${top.recommended}%.` : ""
      }`,
    });

    checks.push({
      label: "File size",
      value: `${result.size_kb} KB`,
      status: toStatus(result.size_kb <= spec.digital_requirements.max_file_size_kb),
      detail: `Maximum: ${spec.digital_requirements.max_file_size_kb} KB.`,
    });

    checks.push({
      label: "File format",
      value: result.format,
      status: spec.digital_requirements.format.includes(result.format.toLowerCase())
        ? "pass"
        : "review",
      detail: `Accepted formats: ${spec.digital_requirements.format.join(", ").toUpperCase()}.`,
    });
  } else {
    checks.push({
      label: "Output size",
      value: `${result.dimensions.replace("x", " × ")} px`,
      status: "review",
      detail: "The live specification was unavailable, so the size could not be checked.",
    });
  }

  checks.push({
    label: "Background",
    value: metrics.background_corrected
      ? "Auto-corrected"
      : metrics.background_valid
        ? "Passed"
        : "Review",
    status: metrics.background_valid || metrics.background_corrected ? "pass" : "fail",
    detail: metrics.background_corrected
      ? "The engine corrected the background to the required colour."
      : metrics.background_valid
        ? "The background passed the engine's background check."
        : "The background did not pass. Use a plain wall and even lighting, then reprocess.",
  });

  const passed = checks.filter((check) => check.status === "pass").length;
  const review = checks.filter((check) => check.status === "review").length;
  const failed = checks.filter((check) => check.status === "fail").length;

  const tone = failed > 0 ? "failed" : review > 0 ? "review" : "ready";
  const headline =
    tone === "ready"
      ? `Every measured check is within the ${spec?.country.name ?? "required"} specification.`
      : tone === "review"
        ? "Review the flagged check before you submit the photo."
        : "One or more technical checks failed. Try another photo before you submit.";

  return { checks, passed, review, failed, headline, tone };
}
