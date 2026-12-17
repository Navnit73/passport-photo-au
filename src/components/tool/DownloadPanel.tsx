import Link from "next/link";
import { Download, Printer, RotateCcw } from "lucide-react";

import type { Price } from "@/lib/pricing";

type Props = {
  title: string;
  price: Price;
  photoHref: string;
  /** Null when the print sheet can't be made (no spec for this photo). */
  sheetHref: string | null;
  note: string;
  resultId: string;
  /** Where "New photo" goes: the page the photo was made on. */
  resetHref: string;
};

/** Price, downloads and support reference, as one card. */
export function DownloadPanel({ title, price, photoHref, sheetHref, note, resultId, resetHref }: Props) {
  return (
    <section aria-labelledby="order-heading" className="rounded-2xl border border-[var(--line)] bg-white">
      <div className="px-5 pt-5">
        <div className="flex items-baseline justify-between gap-4">
          <h2 id="order-heading" className="text-sm font-medium text-[var(--ink)]">
            {title}
          </h2>
          <p className="text-2xl font-semibold tabular-nums tracking-tight text-[var(--ink)]">
            {price.label}
          </p>
        </div>
        <p className="mt-1 text-xs leading-5 text-[var(--muted)]">
          One price in {price.currency}. No account or subscription.
        </p>

        <div className="mt-5 flex flex-col gap-2">
          <a href={photoHref} className="btn-primary w-full" download>
            <Download className="h-4 w-4" aria-hidden="true" />
            Download photo
          </a>
          {sheetHref ? (
            <a href={sheetHref} className="btn-secondary w-full" download>
              <Printer className="h-4 w-4" aria-hidden="true" />
              Download print sheet
            </a>
          ) : null}
        </div>
        <p className="mt-3 text-xs leading-5 text-[var(--muted)]">{note}</p>
      </div>

      <div className="mt-5 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-[var(--line)] px-5 py-3">
        <p className="min-w-0 text-[11px] leading-5 text-[var(--muted)]">
          Ref <span className="break-all font-mono text-[var(--ink)]">{resultId}</span>
        </p>
        <Link
          href={resetHref}
          className="inline-flex min-h-6 items-center gap-1.5 rounded text-sm font-medium text-[var(--accent)] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          New photo
        </Link>
      </div>
    </section>
  );
}
