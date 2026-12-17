import type { CSSProperties } from "react";

import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CTASection } from "@/components/CTASection";
import { FAQ } from "@/components/FAQ";
import { LandingHero } from "@/components/hero/LandingHero";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { RelatedTools } from "@/components/sections/RelatedTools";
import { SpecSection } from "@/components/sections/SpecSection";
import { ToolSection } from "@/components/sections/ToolSection";
import { TrustSection } from "@/components/sections/TrustSection";
import { UniqueSection } from "@/components/sections/UniqueSection";
import { UseCaseSection } from "@/components/sections/UseCaseSection";
import { JsonLd } from "@/components/seo/JsonLd";
import type { LandingPage, SectionKey } from "@/content/types";
import { landingPageSchema } from "@/lib/schema";
import type { AuPhotoSpec, CountryOption } from "@/lib/photo-types";

function sectionFor(
  key: SectionKey,
  page: LandingPage,
  spec: AuPhotoSpec | null,
  countries: CountryOption[],
) {
  switch (key) {
    case "tool":
      return <ToolSection page={page} spec={spec} countries={countries} />;
    case "useCase":
      return <UseCaseSection page={page} />;
    case "specs":
      return <SpecSection page={page} spec={spec} />;
    case "how":
      return <HowItWorks page={page} />;
    case "trust":
      return <TrustSection page={page} />;
    case "faq":
      return <FAQ faqs={page.faqs} variant={page.faqVariant} />;
    case "unique":
      return <UniqueSection page={page} spec={spec} />;
    case "related":
      return <RelatedTools page={page} />;
    case "final":
      return <CTASection page={page} />;
    default:
      return null;
  }
}

export function PageRenderer({
  page,
  spec,
  countries,
}: {
  page: LandingPage;
  spec: AuPhotoSpec | null;
  countries: CountryOption[];
}) {
  // The tool always follows the hero, so nobody scrolls past content to start.
  const sections: SectionKey[] = page.sections.includes("tool")
    ? ["tool", ...page.sections.filter((key) => key !== "tool")]
    : page.sections;
  const themeStyle = {
    "--paper": page.theme.paper,
    "--ink": page.theme.ink,
    "--accent": page.theme.accent,
    "--accent-2": page.theme.accent2,
    "--on-accent": page.theme.onAccent,
  } as CSSProperties;

  return (
    <article className="site-page" style={themeStyle} data-page={page.slug}>
      <Breadcrumbs label={page.h1} />
      <LandingHero page={page} spec={spec} />
      {sections.map((key) => (
        <div key={key}>{sectionFor(key, page, spec, countries)}</div>
      ))}
      <JsonLd data={landingPageSchema(page)} />
    </article>
  );
}
