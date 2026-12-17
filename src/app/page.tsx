import type { Metadata } from "next";

import { HomePage } from "@/components/home/HomePage";
import { getAustraliaSpec, getCountries } from "@/lib/photo-api";
import { absoluteUrl, siteUrl } from "@/lib/site";

export const revalidate = 43_200;

export const metadata: Metadata = {
  title: {
    absolute: "Passport Photo Maker Online | Passport Photo AU",
  },
  description:
    "Online passport photo maker for Australia and 60+ countries. Upload a portrait, we crop and check it to the live spec, then download a JPEG or 4 × 6 print sheet.",
  alternates: { canonical: "/", languages: { "en-AU": "/", "x-default": "/" } },
  openGraph: {
    type: "website",
    locale: "en_AU",
    url: siteUrl,
    siteName: "Passport Photo AU",
    title: "Passport Photo Maker Online | Passport Photo AU",
    description:
      "Online passport photo maker for Australia and 60+ countries. Upload a portrait, we crop and check it to the live spec, then download a JPEG or 4 × 6 print sheet.",
    images: [
      {
        url: absoluteUrl("/og?title=Passport%20photo%20maker%2C%20checked%20to%20spec.&kicker=Australia%20%2B%2060%20countries"),
        width: 1200,
        height: 630,
        alt: "Passport Photo AU — online passport and visa photo maker",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Passport Photo Maker Online | Passport Photo AU",
    description:
      "Online passport photo maker for Australia and 60+ countries. Upload a portrait and download a JPEG or 4 × 6 print sheet.",
    images: [
      absoluteUrl("/og?title=Passport%20photo%20maker%2C%20checked%20to%20spec.&kicker=Australia%20%2B%2060%20countries"),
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
