"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState, type ReactNode } from "react";

import { DownloadPanel, type InitialOrderState } from "@/components/tool/DownloadPanel";
import { CheckStatus, ChecksPanel } from "@/components/tool/PhotoPreview";
import type { AuPhotoSpec, ProcessResult } from "@/lib/photo-types";
import type { Price } from "@/lib/pricing";

type Props = {
  id: string;
  price: Price;
  previewSrc: string;
  supportEmail: string;
  initialOrder: InitialOrderState | null;
  /** The saved record: full checks and the print sheet. */
  full?: { result: ProcessResult; spec: AuPhotoSpec | null; returnTo: string };
};

const downloadHref = (id: string) => `/api/photo/download?resultId=${encodeURIComponent(id)}`;
const inlinePhotoSrc = (id: string) => `${downloadHref(id)}&inline=1`;

/** Print size in pixels at 300 DPI, from the spec's physical size in millimetres. */
function sheetHref(id: string, spec: AuPhotoSpec | null) {
  if (!spec?.photo_spec.width_mm || !spec.photo_spec.height_mm) return null;
  const w = Math.round((spec.photo_spec.width_mm / 25.4) * 300);
  const h = Math.round((spec.photo_spec.height_mm / 25.4) * 300);
  return `/api/photo/sheet?resultId=${encodeURIComponent(id)}&w=${w}&h=${h}`;
}

function sizeOf(dimensions: string) {
  const match = dimensions.match(/^(\d+)x(\d+)$/i);
  return match ? { width: Number(match[1]), height: Number(match[2]) } : { width: 413, height: 531 };
}

/**
 * Built so the photo and the checkout/download panel are both on screen without scrolling:
 * the photo's height is capped to the viewport, and the panel sits right under it (phone) or beside it.
 */
function Layout({
  src,
  size,
  paid,
  status,
  children,
}: {
  src: string;
  size: { width: number; height: number };
  paid: boolean;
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
      <figure className="flex min-w-0 flex-col items-center justify-center rounded-[21px] bg-white p-4 sm:p-6">
        <Image
          src={src}
          alt={paid ? "Your processed passport photo" : "Preview of your processed passport photo"}
          {...size}
          unoptimized
          priority
          draggable={paid}
          onContextMenu={paid ? undefined : (e) => e.preventDefault()}
          className={`h-[min(38svh,340px)] w-auto rounded-md shadow-[0_1px_3px_rgba(0,0,0,0.12)] md:h-[min(60svh,540px)] ${
            paid ? "" : "select-none"
          }`}
        />
        {!paid && (
          <figcaption className="mt-3 text-center text-[12px] leading-4 text-[var(--muted)]">
            Annotated preview · Clean digital JPEG and print sheet unlock after payment
          </figcaption>
        )}
      </figure>
      <div className="flex min-w-0 flex-col gap-4">{children}</div>
    </div>
  );
}

export function PreviewResult({
  id,
  price,
  previewSrc,
  supportEmail,
  initialOrder,
  full,
}: Props) {
  const router = useRouter();
  const [paid, setPaid] = useState(initialOrder?.status === "paid");
  const isPaid = paid || initialOrder?.status === "paid";

  const activeSrc = isPaid ? inlinePhotoSrc(id) : previewSrc;

  function handlePaidChange(nextPaid: boolean) {
    setPaid(nextPaid);
    if (nextPaid) router.refresh();
  }

  if (full) {
    const { result, spec, returnTo } = full;
    const sheet = sheetHref(id, spec);
    const dims = result.dimensions.replace("x", " × ");
    return (
      <Layout
        src={activeSrc}
        size={sizeOf(result.dimensions)}
        paid={isPaid}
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
          photoHref={downloadHref(id)}
          sheetHref={sheet}
          note={
            sheet
              ? `Includes a ${dims} px JPEG for online forms and ${spec?.photo_spec.width_mm} × ${spec?.photo_spec.height_mm} mm copies on 4 × 6 in paper. Print at 100%, not “fit to page”.`
              : `Includes a ${dims} px JPEG for online forms.`
          }
          resultId={result.result_id}
          resetHref={returnTo}
          supportEmail={supportEmail}
          initialOrder={initialOrder}
          onPaidChange={handlePaidChange}
        />
        <ChecksPanel result={result} spec={spec} />
      </Layout>
    );
  }

  return (
    <Layout
      src={activeSrc}
      size={{ width: 413, height: 531 }}
      paid={isPaid}
      status={<p className="text-[15px] text-[var(--muted)]">Measured checks are unavailable for this photo</p>}
    >
      <DownloadPanel
        title="Digital photo"
        price={price}
        photoHref={downloadHref(id)}
        sheetHref={null}
        note="Includes a JPEG for online forms."
        resultId={id}
        resetHref="/"
        supportEmail={supportEmail}
        initialOrder={initialOrder}
        onPaidChange={handlePaidChange}
      />
    </Layout>
  );
}
