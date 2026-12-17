import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { PageRenderer } from "@/components/PageRenderer";
import { getLandingPage, landingPages } from "@/content";
import { getCountries, getCountrySpec } from "@/lib/photo-api";
import { absoluteUrl } from "@/lib/site";
import { resolveSpecText } from "@/lib/spec-format";

export const revalidate = 43_200;
export const dynamicParams = false;

export function generateStaticParams() {
  return landingPages.map((page) => ({ slug: page.slug }));
}

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const page = getLandingPage(slug);
  if (!page) return {};

  const spec = await getCountrySpec(page.countryCode ?? "AU");
  const title = resolveSpecText(page.metaTitle, spec);
  const description = resolveSpecText(page.metaDescription, spec);
  const canonical = `/${page.slug}`;
  const ogImage = absoluteUrl(
    `/og?title=${encodeURIComponent(page.h1)}&kicker=${encodeURIComponent(page.ogKicker)}`,
  );

  return {
    title: { absolute: title },
    description,
    keywords: [page.primaryKeyword, page.h1],
    alternates: { canonical, languages: { "en-AU": canonical, "x-default": canonical } },
    openGraph: {
      type: "website",
      locale: "en_AU",
      url: canonical,
      siteName: "Passport Photo AU",
      title,
      description,
      images: [
        {
          url: ogImage,
          width: 1200,
          height: 630,
          alt: page.h1,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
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
  };
}

export default async function LandingPageRoute({ params }: Props) {
  const { slug } = await params;
  const page = getLandingPage(slug);
  if (!page) notFound();

  const [spec, countries] = await Promise.all([
    getCountrySpec(page.countryCode ?? "AU"),
    getCountries(),
  ]);
  return <PageRenderer page={page} spec={spec} countries={countries} />;
}
