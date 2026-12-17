import type { Metadata } from "next";
import { headers } from "next/headers";
import { notFound } from "next/navigation";

import { PreviewResult } from "@/components/tool/PreviewResult";
import { getCountrySpec } from "@/lib/photo-api";
import { getPhotoRecord, toProcessResult } from "@/lib/photo-records";
import { priceForCountry } from "@/lib/pricing";
import { resultUrlsFor } from "@/lib/result-files";

// A customer's own photo: never index it or follow out of it.
export const metadata: Metadata = {
  title: "Your photo preview",
  robots: { index: false, follow: false },
};

export default async function PreviewPage({ params }: PageProps<"/preview/[id]">) {
  const { id } = await params;
  const urls = resultUrlsFor(id);
  if (!urls) notFound();

  const [record, requestHeaders] = await Promise.all([getPhotoRecord(id), headers()]);
  const price = priceForCountry(requestHeaders.get("cf-ipcountry"));

  if (record) {
    const spec = await getCountrySpec(record.country);
    return (
      <Shell>
        <PreviewResult
          id={id}
          price={price}
          full={{ result: toProcessResult(record), spec, returnTo: record.returnTo }}
        />
      </Shell>
    );
  }

  // No record (made before the database, or the database is down): show the Cloudinary image if it exists.
  const exists = await fetch(urls.image, {
    method: "HEAD",
    cache: "no-store",
    signal: AbortSignal.timeout(8_000),
  })
    .then((response) => response.status !== 404)
    .catch(() => true); // network trouble: still render; the download route reports real failures
  if (!exists) notFound();

  return (
    <Shell>
      <PreviewResult id={id} price={price} imageUrl={urls.image} previewUrl={urls.preview} />
    </Shell>
  );
}

function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div className="site-page">
      <div className="shell py-10 sm:py-14">
        <div className="mx-auto max-w-4xl">{children}</div>
      </div>
    </div>
  );
}
