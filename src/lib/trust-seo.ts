import type { Metadata } from "next";

import { absoluteUrl, siteUrl } from "@/lib/site";

type TrustSeoOptions = {
  title: string;
  description: string;
  path: string;
  kicker: string;
  accent?: string;
};

export function trustMetadata({
  title,
  description,
  path,
  kicker,
  accent = "0F5D46",
}: TrustSeoOptions): Metadata {
  const canonical = path.startsWith("/") ? path : `/${path}`;
  const fullTitle = `${title} | Passport Photo AU`;
  const ogImage = absoluteUrl(
    `/og?title=${encodeURIComponent(title)}&kicker=${encodeURIComponent(kicker)}&accent=${encodeURIComponent(accent)}`,
  );

  return {
    title,
    description,
    alternates: { canonical, languages: { "en-AU": canonical, "x-default": canonical } },
    openGraph: {
      type: "website",
      locale: "en_AU",
      url: canonical,
      siteName: "Passport Photo AU",
      title: fullTitle,
      description,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: `${title} — Passport Photo AU`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [ogImage],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },
    metadataBase: new URL(siteUrl),
  };
}
