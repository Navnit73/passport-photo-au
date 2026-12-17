import Link from "next/link";
import { ChevronRight, Download, Printer } from "lucide-react";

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

/** The buy panel: what you get, the price, the downloads. */
export function DownloadPanel({ title, price, photoHref, sheetHref, note, resultId, resetHref }: Props) {
  return (
    <section aria-labelledby="order-heading" className="rounded-[21px] bg-white p-5 sm:p-6">
      <div className="flex items-baseline justify-between gap-4">
        <h2 id="order-heading" className="text-[15px] font-medium text-[var(--ink)]">
          {title}
        </h2>
        <p className="text-[28px] font-semibold leading-none tracking-[-0.02em] tabular-nums text-[var(--ink)]">
          {price.label}
        </p>
      </div>
      <p className="mt-1.5 text-[13px] leading-5 text-[var(--muted)]">
        One price in {price.currency}. No account or subscription.
      </p>

      <div className="mt-4 flex flex-col gap-2">
        <a href={photoHref} className="apple-pill apple-pill--primary w-full" download>
          <Download className="h-[18px] w-[18px]" aria-hidden="true" />
          Download photo
        </a>
        {sheetHref ? (
          <a href={sheetHref} className="apple-pill apple-pill--secondary w-full" download>
            <Printer className="h-[18px] w-[18px]" aria-hidden="true" />
            Download print sheet
          </a>
        ) : null}
      </div>
      <p className="mt-4 text-[13px] leading-5 text-[var(--muted)]">{note}</p>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-[var(--line)] pt-5">
        <p className="min-w-0 text-[12px] leading-5 text-[var(--muted)]">
          Ref <span className="break-all tabular-nums">{resultId}</span>
        </p>
        <Link href={resetHref} className="apple-link inline-flex items-center text-[15px]">
          New photo
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
