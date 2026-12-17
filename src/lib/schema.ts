import type { LandingPage } from "@/content/types";
import { business, site, siteUrl } from "@/lib/site";

function hasRealValue(value: string) {
  return !/example\.com|0000|00 example|placeholder|add your|your-domain/i.test(value);
}

export function organizationSchema() {
  const contactPoint: Record<string, unknown> = {
    "@type": "ContactPoint",
    contactType: "customer support",
    availableLanguage: ["English"],
    areaServed: "AU",
  };
  if (hasRealValue(business.email)) contactPoint.email = business.email;
  if (hasRealValue(business.phone)) contactPoint.telephone = business.phone;

  const organization: Record<string, unknown> = {
    "@type": "Organization",
    "@id": `${siteUrl}/#organization`,
    name: site.name,
    legalName: hasRealValue(business.legalEntity) ? business.legalEntity : site.name,
    url: siteUrl,
    logo: {
      "@type": "ImageObject",
      url: `${siteUrl}/logo.svg`,
    },
    description: site.description,
    areaServed: {
      "@type": "Country",
      name: "Australia",
    },
    contactPoint: [contactPoint],
  };

  if (hasRealValue(business.address)) {
    organization.address = {
      "@type": "PostalAddress",
      streetAddress: business.address,
      addressLocality: "Sydney",
      addressRegion: "NSW",
      postalCode: "2000",
      addressCountry: "AU",
    };
  }

  return organization;
}

export function websiteSchema() {
  return {
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    url: siteUrl,
    name: site.name,
    inLanguage: "en-AU",
    publisher: { "@id": `${siteUrl}/#organization` },
    description: site.description,
  };
}

export function landingPageSchema(page: LandingPage) {
  const pageUrl = `${siteUrl}/${page.slug}`;

  return [
    {
      "@type": "WebApplication",
      "@id": `${pageUrl}#webapp`,
      name: page.h1,
      url: pageUrl,
      description: page.metaDescription,
      applicationCategory: "MultimediaApplication",
      operatingSystem: "Web browser",
      browserRequirements: "Requires JavaScript and a modern browser.",
      inLanguage: "en-AU",
      isAccessibleForFree: true,
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "AUD",
      },
      featureList: [
        "Country API-driven Australian photo specifications",
        "Automatic face, background and crop checks",
        "JPEG download and 4 x 6 in print sheet",
        "Server-side processing with no account required",
      ],
      publisher: { "@id": `${siteUrl}/#organization` },
    },
    {
      "@type": "FAQPage",
      "@id": `${pageUrl}#faq`,
      mainEntity: page.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    },
    {
      "@type": "BreadcrumbList",
      "@id": `${pageUrl}#breadcrumb`,
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: siteUrl,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: page.h1,
          item: pageUrl,
        },
      ],
    },
  ];
}

export function breadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    "@type": "BreadcrumbList",
    "@id": `${items[items.length - 1]?.url ?? siteUrl}#breadcrumb`,
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  };
}
