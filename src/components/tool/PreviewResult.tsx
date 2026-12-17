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

/**
 * Built so the photo and the download button are both on screen without scrolling:
 * the photo's height is capped to the viewport, and the buy panel sits right under it (phone) or beside it.
 */
function Layout({
  src,
  size,
  status,
  children,
}: {
  src: string;
  size: { width: number; height: number };
  status: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_minmax(0,26rem)] md:items-start md:gap-x-8">
      <header className="md:col-span-2">
        <h1 className="text-[26px] font-semibold leading-tight tracking-[-0.02em] text-[var(--ink)] sm:text-[32px]">
          Your photo is ready
        </h1>
        <div className="mt-1.5">{status}</div>
      </header>
      <figure className="flex min-w-0 justify-center rounded-[21px] bg-white p-4 sm:p-6">
          <Image
            src={src}
            alt="Your processed passport photo"
            {...size}
            unoptimized
            priority
            className="h-[min(38svh,340px)] w-auto rounded-md shadow-[0_1px_3px_rgba(0,0,0,0.12)] md:h-[min(60svh,540px)]"
          />
      </figure>
      <div className="flex min-w-0 flex-col gap-4">{children}</div>
    </div>
  );
}

export function PreviewResult({ id, price, full, imageUrl = "" }: Props) {
  if (full) {
    const { result, spec, returnTo } = full;
    const sheet = sheetHref(result.image_url, spec);
    const dims = result.dimensions.replace("x", " × ");
    return (
      <Layout
        src={result.image_url}
        size={sizeOf(result.dimensions)}
        status={
          <CheckStatus
            result={result}
            spec={spec}
            meta={`${spec ? `${spec.country.name} passport · ` : ""}${dims} px`}
          />
        }
      >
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
      src={imageUrl}
      size={{ width: 413, height: 531 }}
      status={<p className="text-[15px] text-[var(--muted)]">Measured checks are unavailable for this photo</p>}
    >
      <DownloadPanel
        title="Digital photo"
        price={price}
        photoHref={downloadHref(imageUrl)}
        sheetHref={null}
        note="A JPEG for online forms."
        resultId={id}
        resetHref="/"
      />
    </Layout>
  );
}
