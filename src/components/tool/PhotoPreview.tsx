import Image from "next/image";
import { AlertTriangle, CheckCircle2, ChevronDown, XCircle } from "lucide-react";

import { buildComplianceSummary } from "@/lib/compliance";
import type { AuPhotoSpec, ProcessResult } from "@/lib/photo-types";

type Props = { result: ProcessResult; spec: AuPhotoSpec | null };

function StatusIcon({ status, className = "h-4 w-4" }: { status: "pass" | "review" | "fail"; className?: string }) {
  if (status === "pass") return <CheckCircle2 className={`${className} text-[#1d8a3a]`} aria-hidden="true" />;
  if (status === "review") return <AlertTriangle className={`${className} text-[#b25000]`} aria-hidden="true" />;
  return <XCircle className={`${className} text-[#d70015]`} aria-hidden="true" />;
}

/** One-line verdict: short when everything passed, the full headline when something needs attention. */
export function CheckStatus({ result, spec, meta }: Props & { meta: string }) {
  const summary = buildComplianceSummary(spec, result);
  const status = summary.tone === "ready" ? "pass" : summary.tone === "review" ? "review" : "fail";
  return (
    <p className="flex items-start gap-1.5 text-[15px] leading-6 text-[var(--muted)]" role="status">
      <StatusIcon status={status} className="mt-1 h-4 w-4 shrink-0" />
      <span className="min-w-0">
        <span className="font-medium text-[var(--ink)]">
          {summary.tone === "ready" ? `All ${summary.passed} checks passed` : summary.headline}
        </span>{" "}
        · <span className="whitespace-nowrap">{meta}</span>
      </span>
    </p>
  );
}

/** Every measured check as a spec list, collapsed unless something needs attention. */
export function ChecksPanel({ result, spec }: Props) {
  const summary = buildComplianceSummary(spec, result);
  return (
    <details className="group rounded-[21px] bg-white" open={summary.tone !== "ready"}>
      <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 rounded-[21px] px-5 text-[17px] font-semibold text-[var(--ink)] sm:px-6 [&::-webkit-details-marker]:hidden">
        Measured checks and size guide
        <ChevronDown
          className="h-5 w-5 text-[var(--muted)] transition-transform group-open:rotate-180"
          aria-hidden="true"
        />
      </summary>
      {result.preview_url ? (
        <Image
          src={result.preview_url}
          alt="Size guide showing the measured head height and eye line on your photo"
          width={1026}
          height={1040}
          unoptimized
          className="mx-auto h-auto w-full max-w-sm px-5"
        />
      ) : null}
      <p className="px-5 pt-2 text-[13px] leading-5 text-[var(--muted)] sm:px-6">
        A technical pre-check, not a guarantee of government acceptance.
      </p>
      <dl className="px-5 pb-3 sm:px-6">
        {summary.checks.map((check) => (
          <div key={check.label} className="flex items-start gap-3 border-t border-[var(--line)] py-4">
            <StatusIcon status={check.status} className="mt-0.5 h-4 w-4 shrink-0" />
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                <dt className="text-[15px] text-[var(--ink)]">{check.label}</dt>
                <dd className="text-[15px] tabular-nums text-[var(--ink)]">{check.value}</dd>
              </div>
              {check.detail ? (
                <p className="mt-1 text-[13px] leading-5 text-[var(--muted)]">{check.detail}</p>
              ) : null}
            </div>
          </div>
        ))}
      </dl>
    </details>
  );
}
