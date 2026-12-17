import type { Metadata } from "next";

import { HomePage } from "@/components/home/HomePage";
import { getAustraliaSpec, getCountries } from "@/lib/photo-api";
import { absoluteUrl, siteUrl } from "@/lib/site";

export const revalidate = 43_200;

export const metadata: Metadata = {
  title: {
    absolute: "Australian Passport Photo Online | Passport Photo AU",
  },
  description:
    "Make an Australian passport, visa or ID photo online. Upload a portrait, let the AU engine crop and check it, and download a JPEG or 4 × 6 print sheet.",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_AU",
    url: siteUrl,
    siteName: "Passport Photo AU",
    title: "Australian Passport Photo Online | Passport Photo AU",
    description:
      "Make an Australian passport, visa or ID photo online. Upload a portrait, let the AU engine crop and check it, and download a JPEG or 4 × 6 print sheet.",
    images: [
      {
        url: absoluteUrl("/og?title=Australian%20passport%20photos%2C%20made%20to%20spec.&kicker=Australia-only%20photo%20tools&accent=0F5D46"),
        width: 1200,
        height: 630,
        alt: "Passport Photo AU — Australian passport and visa photo tools",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Australian Passport Photo Online | Passport Photo AU",
    description:
      "Make an Australian passport, visa or ID photo online. Upload a portrait and download a JPEG or 4 × 6 print sheet.",
    images: [
      absoluteUrl("/og?title=Australian%20passport%20photos%2C%20made%20to%20spec.&kicker=Australia-only%20photo%20tools&accent=0F5D46"),
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default async function Home() {
  const [spec, countries] = await Promise.all([getAustraliaSpec(), getCountries()]);
  return <HomePage spec={spec} countries={countries} />;
}
