import { Breadcrumbs } from "@/components/Breadcrumbs";
import { CTASection } from "@/components/CTASection";
import { FAQ } from "@/components/FAQ";
import { LandingHero } from "@/components/hero/LandingHero";
import { ToolHero } from "@/components/hero/ToolHero";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { RelatedTools } from "@/components/sections/RelatedTools";
import { SpecSection } from "@/components/sections/SpecSection";
import { ToolSection } from "@/components/sections/ToolSection";
import { TrustSection } from "@/components/sections/TrustSection";
import { UniqueSection } from "@/components/sections/UniqueSection";
import { UseCaseSection } from "@/components/sections/UseCaseSection";
import { VisualGuidesSection } from "@/components/sections/VisualGuidesSection";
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
      return <ToolSection page={page} countries={countries} />;
    case "useCase":
      return <UseCaseSection page={page} />;
    case "specs":
      return <SpecSection page={page} spec={spec} />;
    case "visuals":
      return <VisualGuidesSection page={page} />;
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
  const toolInHero = page.hero.variant === "tool";
  // The tool always follows the hero (or sits in it), so nobody scrolls past content to start.
  const rest = page.sections.filter((key) => key !== "tool");
  const sections: SectionKey[] =
    page.sections.includes("tool") && !toolInHero ? ["tool", ...rest] : rest;
  return (
    <article className="site-page" data-page={page.slug}>
      <Breadcrumbs label={page.h1} />
      {toolInHero ? (
        <ToolHero page={page} spec={spec} countries={countries} />
      ) : (
        <LandingHero page={page} spec={spec} />
      )}
      {sections.map((key) => (
        <div key={key}>{sectionFor(key, page, spec, countries)}</div>
      ))}
      <JsonLd data={landingPageSchema(page)} />
    </article>
  );
}
