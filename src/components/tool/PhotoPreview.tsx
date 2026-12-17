import Image from "next/image";
import type { ReactNode } from "react";
import { AlertTriangle, CheckCircle2, ChevronDown, XCircle } from "lucide-react";

import { buildComplianceSummary } from "@/lib/compliance";
import type { AuPhotoSpec, ProcessResult } from "@/lib/photo-types";

type Props = {
  beforeUrl: string;
  result: ProcessResult;
  spec: AuPhotoSpec | null;
  children?: ReactNode;
};

function StatusIcon({ status, className = "h-4 w-4" }: { status: "pass" | "review" | "fail"; className?: string }) {
  if (status === "pass") return <CheckCircle2 className={`${className} text-emerald-700`} aria-hidden="true" />;
  if (status === "review") return <AlertTriangle className={`${className} text-amber-700`} aria-hidden="true" />;
  return <XCircle className={`${className} text-red-700`} aria-hidden="true" />;
}

function sizeOf(dimensions: string) {
  const match = dimensions.match(/^(\d+)x(\d+)$/i);
  return match ? { width: Number(match[1]), height: Number(match[2]) } : { width: 413, height: 531 };
}

export function PhotoPreview({ beforeUrl, result, spec, children }: Props) {
  const summary = buildComplianceSummary(spec, result);
  const afterUrl = result.preview_url || result.image_url;
  const dims = result.dimensions.replace("x", " × ");
  const toneStatus = summary.tone === "ready" ? "pass" : summary.tone === "review" ? "review" : "fail";

  return (
    <div>
      <h2 className="text-xl font-semibold tracking-tight text-[var(--ink)] sm:text-2xl">
        Your photo is ready
      </h2>
      <p className="mt-1 font-mono text-xs text-[var(--muted)] tabular-nums">
        {spec ? `${spec.country.name} passport · ` : ""}
        {dims} px · {result.format.toUpperCase()} · {result.size_kb} KB
      </p>

      <div className="mt-5 grid gap-6 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:items-start">
        <figure className="relative mx-auto w-full max-w-[15rem] md:max-w-none">
          {/* The preview may be an annotated guide wider than the photo, so keep its natural ratio. */}
          <Image
            src={afterUrl}
            alt="Your processed passport photo, cropped to size with a plain background"
            {...sizeOf(result.dimensions)}
            unoptimized
            className="h-auto w-full rounded-xl border border-[var(--line)] bg-[var(--soft)]"
          />
          <div className="absolute -bottom-3 -left-3 h-16 w-12 sm:h-20 sm:w-16 overflow-hidden rounded-lg border-2 border-white bg-[var(--soft)] shadow-sm">
            <Image
              src={beforeUrl}
              alt="Your original photo"
              fill
              unoptimized
              sizes="64px"
              className="object-cover"
            />
          </div>
          <figcaption className="sr-only">Processed photo, with your original shown in the corner</figcaption>
        </figure>

        <div className="min-w-0">
          <div className="flex items-start gap-2" role="status">
            <StatusIcon status={toneStatus} className="mt-0.5 h-5 w-5 shrink-0" />
            <div>
              <p className="text-sm font-medium text-[var(--ink)]">{summary.headline}</p>
              <p className="mt-0.5 text-xs leading-5 text-[var(--muted)]">
                {summary.passed} passed
                {summary.review ? ` · ${summary.review} to review` : ""}
                {summary.failed ? ` · ${summary.failed} failed` : ""}. A technical pre-check, not
                a guarantee of government acceptance.
              </p>
            </div>
          </div>

          {children}
        </div>
      </div>

      <details
        className="group mt-8 rounded-xl border border-[var(--line)] bg-white"
        open={summary.tone !== "ready"}
      >
        <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 text-sm font-medium text-[var(--ink)] [&::-webkit-details-marker]:hidden">
          Measured checks
          <ChevronDown className="h-4 w-4 text-[var(--muted)] transition-transform group-open:rotate-180" aria-hidden="true" />
        </summary>
        <ul className="divide-y divide-[var(--line)] border-t border-[var(--line)]">
          {summary.checks.map((check) => (
            <li key={check.label} className="flex items-start gap-3 px-4 py-3">
              <span className="mt-0.5 shrink-0">
                <StatusIcon status={check.status} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex flex-wrap items-baseline justify-between gap-x-4">
                  <span className="text-sm text-[var(--ink)]">{check.label}</span>
                  <span className="font-mono text-sm text-[var(--ink)] tabular-nums">{check.value}</span>
                </span>
                {check.detail ? (
                  <span className="mt-0.5 block text-xs leading-5 text-[var(--muted)]">{check.detail}</span>
                ) : null}
              </span>
            </li>
          ))}
        </ul>
      </details>
    </div>
  );
}
