import { AlertTriangle, CheckCircle2, ChevronDown, XCircle } from "lucide-react";

import { buildComplianceSummary } from "@/lib/compliance";
import type { AuPhotoSpec, ProcessResult } from "@/lib/photo-types";

type Props = { result: ProcessResult; spec: AuPhotoSpec | null };

function StatusIcon({ status, className = "h-4 w-4" }: { status: "pass" | "review" | "fail"; className?: string }) {
  if (status === "pass") return <CheckCircle2 className={`${className} text-emerald-700`} aria-hidden="true" />;
  if (status === "review") return <AlertTriangle className={`${className} text-amber-700`} aria-hidden="true" />;
  return <XCircle className={`${className} text-red-700`} aria-hidden="true" />;
}

/** One-line verdict from the engine's measurements. */
export function CheckStatus({ result, spec }: Props) {
  const summary = buildComplianceSummary(spec, result);
  const status = summary.tone === "ready" ? "pass" : summary.tone === "review" ? "review" : "fail";
  return (
    <div className="flex items-start gap-2" role="status">
      <StatusIcon status={status} className="mt-0.5 h-5 w-5 shrink-0" />
      <div className="min-w-0">
        <p className="text-sm font-medium leading-6 text-[var(--ink)]">{summary.headline}</p>
        <p className="mt-1 text-xs leading-5 text-[var(--muted)]">
          {summary.passed} passed
          {summary.review ? ` · ${summary.review} to review` : ""}
          {summary.failed ? ` · ${summary.failed} failed` : ""}. A technical pre-check, not a
          guarantee of government acceptance.
        </p>
      </div>
    </div>
  );
}

/** Every measured check, collapsed unless something needs attention. */
export function ChecksPanel({ result, spec }: Props) {
  const summary = buildComplianceSummary(spec, result);
  return (
    <details
      className="group rounded-2xl border border-[var(--line)] bg-white"
      open={summary.tone !== "ready"}
    >
      <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 rounded-2xl px-5 py-3 text-sm font-medium text-[var(--ink)] focus-visible:outline-2 focus-visible:outline-[var(--accent)] [&::-webkit-details-marker]:hidden">
        Measured checks
        <ChevronDown
          className="h-4 w-4 text-[var(--muted)] transition-transform group-open:rotate-180"
          aria-hidden="true"
        />
      </summary>
      <ul className="divide-y divide-[var(--line)] border-t border-[var(--line)]">
        {summary.checks.map((check) => (
          <li key={check.label} className="flex items-start gap-3 px-5 py-3">
            <span className="mt-0.5 shrink-0">
              <StatusIcon status={check.status} />
            </span>
            <span className="min-w-0 flex-1">
              <span className="flex flex-wrap items-baseline justify-between gap-x-4">
                <span className="text-sm text-[var(--ink)]">{check.label}</span>
                <span className="font-mono text-sm tabular-nums text-[var(--ink)]">{check.value}</span>
              </span>
              {check.detail ? (
                <span className="mt-1 block text-xs leading-5 text-[var(--muted)]">{check.detail}</span>
              ) : null}
            </span>
          </li>
        ))}
      </ul>
    </details>
  );
}
