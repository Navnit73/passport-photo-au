import type { Metadata } from "next";
import { cookies, headers } from "next/headers";
import { notFound } from "next/navigation";

import type { InitialOrderState } from "@/components/tool/DownloadPanel";
import { PreviewResult } from "@/components/tool/PreviewResult";
import { getLatestOrderByResultId, paidCookieName, verifyPaidToken } from "@/lib/orders";
import { getCountrySpec } from "@/lib/photo-api";
import { getPhotoRecord, toProcessResult } from "@/lib/photo-records";
import { priceForCountry } from "@/lib/pricing";
import { resultUrlsFor } from "@/lib/result-files";
import { business } from "@/lib/site";

export const dynamic = "force-dynamic";

// A customer's own photo: never index it or follow out of it.
export const metadata: Metadata = {
  title: "Your photo preview",
  robots: { index: false, follow: false },
};

export default async function PreviewPage({ params }: PageProps<"/preview/[id]">) {
  const { id } = await params;
  const urls = resultUrlsFor(id);
  if (!urls) notFound();

  const [record, requestHeaders, cookieStore, latestOrder] = await Promise.all([
    getPhotoRecord(id),
    headers(),
    cookies(),
    getLatestOrderByResultId(id),
  ]);
  const price = priceForCountry(requestHeaders.get("cf-ipcountry"));
  const cookieOrderId = latestOrder
    ? null
    : verifyPaidToken(cookieStore.get(paidCookieName(id))?.value, id);

  const initialOrder: InitialOrderState | null = latestOrder
    ? {
        orderId: latestOrder.orderId,
        status: latestOrder.status,
        declined:
          latestOrder.paypalStatus === "denied" || latestOrder.paypalStatus === "reversed",
        customerEmail: latestOrder.customerEmail,
        emailed: latestOrder.mail?.customer === "sent",
      }
    : cookieOrderId
      ? {
          orderId: cookieOrderId,
          status: "paid",
          customerEmail: "",
          emailed: false,
        }
      : null;

  const previewSrc = record?.previewUrl || urls.preview;

  if (record) {
    const spec = await getCountrySpec(record.country);
    // Strip the clean image_url before payment so it is never leaked in the RSC payload.
    const safeResult = { ...toProcessResult(record), image_url: "" };
    return (
      <Shell>
        <PreviewResult
          id={id}
          price={price}
          previewSrc={previewSrc}
          supportEmail={business.email}
          initialOrder={initialOrder}
          full={{ result: safeResult, spec, returnTo: record.returnTo }}
        />
      </Shell>
    );
  }

  // No record (made before the database, or the database is down): verify the Cloudinary image exists.
  const exists = await fetch(urls.image, {
    method: "HEAD",
    cache: "no-store",
    signal: AbortSignal.timeout(8_000),
  })
    .then((response) => response.status !== 404)
    .catch(() => true);
  if (!exists) notFound();

  return (
    <Shell>
      <PreviewResult
        id={id}
        price={price}
        previewSrc={previewSrc}
        supportEmail={business.email}
        initialOrder={initialOrder}
      />
    </Shell>
  );
}

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="apple-page">
      <div className="shell py-5 sm:py-8">
        <div className="mx-auto max-w-6xl">{children}</div>
      </div>
    </div>
  );
}
