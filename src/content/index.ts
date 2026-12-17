import { cardPages } from "@/content/card-pages";
import { familyPages } from "@/content/family-pages";
import { globalPages } from "@/content/global-pages";
import { licencePages } from "@/content/licence-pages";
import { passportPages } from "@/content/passport-pages";
import { utilityPages } from "@/content/utility-pages";
import { visaPages } from "@/content/visa-pages";
import type { LandingPage } from "@/content/types";

export const landingPages: LandingPage[] = [
  ...passportPages,
  ...familyPages,
  ...utilityPages,
  ...visaPages,
  ...licencePages,
  ...cardPages,
  ...globalPages,
];

export const landingPageBySlug = new Map(
  landingPages.map((page) => [page.slug, page] as const),
);

export function getLandingPage(slug: string): LandingPage | undefined {
  return landingPageBySlug.get(slug);
}

export function getRelatedPages(page: LandingPage): LandingPage[] {
  return page.related
    .map((slug) => landingPageBySlug.get(slug))
    .filter((item): item is LandingPage => Boolean(item));
}

export type { LandingPage };
