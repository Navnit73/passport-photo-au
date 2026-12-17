import Image from "next/image";
import type { ReactNode } from "react";

import { DownloadPanel } from "@/components/tool/DownloadPanel";
import { CheckStatus, ChecksPanel } from "@/components/tool/PhotoPreview";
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

const downloadHref = (url: string) => `/api/photo/download?url=${encodeURIComponent(url)}`;

/** Print size in pixels at 300 DPI, from the spec's physical size in millimetres. */
function sheetHref(url: string, spec: AuPhotoSpec | null) {
  if (!spec?.photo_spec.width_mm || !spec.photo_spec.height_mm) return null;
  const w = Math.round((spec.photo_spec.width_mm / 25.4) * 300);
  const h = Math.round((spec.photo_spec.height_mm / 25.4) * 300);
  return `/api/photo/sheet?url=${encodeURIComponent(url)}&w=${w}&h=${h}`;
}

function sizeOf(dimensions: string) {
  const match = dimensions.match(/^(\d+)x(\d+)$/i);
  return match ? { width: Number(match[1]), height: Number(match[2]) } : { width: 413, height: 531 };
}

function Layout({ meta, image, children }: { meta: string | null; image: ReactNode; children: ReactNode }) {
  return (
    <div>
      <h1 className="text-2xl font-semibold tracking-tight text-[var(--ink)] sm:text-3xl">
        Your photo is ready
      </h1>
      {meta ? (
        <p className="mt-2 font-mono text-xs tabular-nums text-[var(--muted)]">{meta}</p>
      ) : null}
      <div className="mt-8 grid gap-8 md:grid-cols-2 md:items-start md:gap-10">
        <figure className="mx-auto w-full max-w-sm overflow-hidden rounded-2xl border border-[var(--line)] bg-white md:max-w-none">
          {image}
        </figure>
        <div className="flex min-w-0 flex-col gap-5">{children}</div>
      </div>
    </div>
  );
}

export function PreviewResult({ id, price, full, imageUrl = "", previewUrl = "" }: Props) {
  if (full) {
    const { result, spec, returnTo } = full;
    const sheet = sheetHref(result.image_url, spec);
    const dims = result.dimensions.replace("x", " × ");
    return (
      <Layout
        meta={`${spec ? `${spec.country.name} passport · ` : ""}${dims} px · ${result.format.toUpperCase()} · ${result.size_kb} KB`}
        image={
          // The preview is an annotated guide with its own ratio; h-auto keeps it.
          <Image
            src={result.preview_url || result.image_url}
            alt="Your processed passport photo with its measured size guides"
            {...sizeOf(result.dimensions)}
            unoptimized
            priority
            className="h-auto w-full"
          />
        }
      >
        <CheckStatus result={result} spec={spec} />
        <DownloadPanel
          title={sheet ? "Digital photo and print sheet" : "Digital photo"}
          price={price}
          photoHref={downloadHref(result.image_url)}
          sheetHref={sheet}
          note={
            sheet
              ? `A ${dims} px JPEG for online forms, and ${spec?.photo_spec.width_mm} × ${spec?.photo_spec.height_mm} mm copies on 4 × 6 in paper. Print at 100%, not “fit to page”.`
              : `A ${dims} px JPEG for online forms. The print sheet needs the live spec, which is unavailable right now.`
          }
          resultId={result.result_id}
          resetHref={returnTo}
        />
        <ChecksPanel result={result} spec={spec} />
      </Layout>
    );
  }

  return (
    <Layout
      meta={null}
      image={
        <Image
          src={previewUrl}
          alt="Your processed passport photo with its measured size guides"
          width={1026}
          height={1040}
          unoptimized
          priority
          className="h-auto w-full"
        />
      }
    >
      <DownloadPanel
        title="Digital photo"
        price={price}
        photoHref={downloadHref(imageUrl)}
        sheetHref={null}
        note="A JPEG for online forms. The measured checks for this photo are unavailable."
        resultId={id}
        resetHref="/"
      />
    </Layout>
  );
}
