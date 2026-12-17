import Link from "next/link";
import { Download, Printer, RotateCcw } from "lucide-react";

import type { AuPhotoSpec, ProcessResult } from "@/lib/photo-types";

type Props = {
  result: ProcessResult;
  spec: AuPhotoSpec | null;
  /** Where "New photo" goes: the page the photo was made on. */
  resetHref: string;
};

/** Print size in pixels at 300 DPI, from the spec's physical size in millimetres. */
function getSheetDimensions(spec: AuPhotoSpec | null) {
  if (!spec?.photo_spec.width_mm || !spec.photo_spec.height_mm) return null;
  return {
    width: Math.round((spec.photo_spec.width_mm / 25.4) * 300),
    height: Math.round((spec.photo_spec.height_mm / 25.4) * 300),
  };
}

export function DownloadPanel({ result, spec, resetHref }: Props) {
  const sheet = getSheetDimensions(spec);
  const digitalHref = `/api/photo/download?url=${encodeURIComponent(result.image_url)}`;
  const sheetHref = sheet
    ? `/api/photo/sheet?url=${encodeURIComponent(result.image_url)}&w=${sheet.width}&h=${sheet.height}`
    : null;

  return (
    <section aria-labelledby="download-heading" className="mt-5">
      <h3 id="download-heading" className="sr-only">
        Download your photo
      </h3>
      <div className="flex flex-col gap-2">
        <a href={digitalHref} className="btn-primary w-full py-3 text-base" download>
          <Download className="h-5 w-5" aria-hidden="true" />
          Download photo
        </a>
        {sheetHref ? (
          <a href={sheetHref} className="btn-secondary w-full" download>
            <Printer className="h-4 w-4" aria-hidden="true" />
            Download 4 × 6 print sheet
          </a>
        ) : null}
      </div>
      <p className="mt-3 text-xs leading-5 text-[var(--muted)]">
        The photo is a {result.dimensions.replace("x", " × ")} px {result.format.toUpperCase()} for
        online forms.{" "}
        {sheetHref
          ? `The print sheet fits ${spec?.photo_spec.width_mm} × ${spec?.photo_spec.height_mm} mm copies on 4 × 6 in paper. Print it at 100%, not “fit to page”.`
          : "The print sheet needs the live spec, which is unavailable right now."}
      </p>

      <div className="mt-4 flex flex-col items-start gap-1 border-t border-[var(--line)] pt-3 lg:flex-row lg:items-center lg:justify-between lg:gap-4">
        <p className="min-w-0 text-[11px] leading-5 text-[var(--muted)]">
          Support reference{" "}
          <span className="break-all font-mono text-[var(--ink)]">{result.result_id}</span>
        </p>
        <Link href={resetHref} className="btn-ghost -ml-2 shrink-0 lg:ml-0 lg:-mr-2">
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          New photo
        </Link>
      </div>
    </section>
  );
}
