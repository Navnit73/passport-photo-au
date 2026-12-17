import Image from "next/image";
import Link from "next/link";
import { Download, RotateCcw } from "lucide-react";

import { DownloadPanel } from "@/components/tool/DownloadPanel";
import { PhotoPreview } from "@/components/tool/PhotoPreview";
import type { AuPhotoSpec, ProcessResult } from "@/lib/photo-types";
import type { Price } from "@/lib/pricing";

type Props = {
  id: string;
  price: Price;
  /** The saved record: full checks and the print sheet. */
  full?: { result: ProcessResult; spec: AuPhotoSpec | null; returnTo: string };
  /** Without a record, only the Cloudinary image is known. */
  imageUrl?: string;
  previewUrl?: string;
};

function PriceBox({ price }: { price: Price }) {
  return (
    <div className="mt-5 rounded-xl border border-[var(--line)] bg-white px-4 py-3">
      <div className="flex items-baseline justify-between gap-4">
        <span className="text-sm text-[var(--muted)]">Price</span>
        <span className="text-2xl font-semibold tabular-nums text-[var(--ink)]">{price.label}</span>
      </div>
      <p className="mt-1 text-xs leading-5 text-[var(--muted)]">
        One price in {price.currency} for the digital JPEG and the 4 × 6 print sheet. No
        subscription.
      </p>
    </div>
  );
}

export function PreviewResult({ id, price, full, imageUrl = "", previewUrl = "" }: Props) {
  if (full) {
    return (
      <PhotoPreview result={full.result} spec={full.spec}>
        <PriceBox price={price} />
        <DownloadPanel result={full.result} spec={full.spec} resetHref={full.returnTo} />
      </PhotoPreview>
    );
  }

  return (
    <div>
      <h1 className="text-xl font-semibold tracking-tight text-[var(--ink)] sm:text-2xl">
        Your photo is ready
      </h1>
      <div className="mt-5 grid gap-6 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:items-start">
        <Image
          src={previewUrl}
          alt="Your processed passport photo with its measured size guides"
          width={1026}
          height={1040}
          unoptimized
          priority
          className="mx-auto h-auto w-full max-w-sm rounded-xl bg-[var(--soft)] md:max-w-none"
        />
        <div className="min-w-0">
          <PriceBox price={price} />
          <a
            href={`/api/photo/download?url=${encodeURIComponent(imageUrl)}`}
            className="btn-primary mt-5 w-full py-3 text-base"
            download
          >
            <Download className="h-5 w-5" aria-hidden="true" />
            Download photo
          </a>
          <p className="mt-3 text-xs leading-5 text-[var(--muted)]">
            The measured checks for this photo are unavailable. Support reference <span className="break-all font-mono text-[var(--ink)]">{id}</span>
          </p>
          <Link href="/" className="btn-ghost mt-4 -ml-2">
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            New photo
          </Link>
        </div>
      </div>
    </div>
  );
}
