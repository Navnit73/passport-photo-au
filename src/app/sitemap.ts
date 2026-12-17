import type { MetadataRoute } from "next";

import { landingPages } from "@/content";
import { siteUrl } from "@/lib/site";

const staticPages = [
  "/",
  "/about",
  "/contact",
  "/how-it-works",
  "/photo-requirements",
  "/editorial-policy",
  "/faq",
  "/privacy-policy",
  "/terms-of-service",
  "/refund-policy",
  "/cookie-policy",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date("2026-12-17T00:00:00.000Z");

  const staticEntries: MetadataRoute.Sitemap = staticPages.map((path) => ({
    url: path === "/" ? siteUrl : `${siteUrl}${path}`,
    lastModified,
    changeFrequency: path === "/" ? "weekly" : "monthly",
    priority: path === "/" ? 1 : path === "/photo-requirements" ? 0.7 : 0.5,
  }));

  const toolEntries: MetadataRoute.Sitemap = landingPages.map((page) => ({
    url: `${siteUrl}/${page.slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...staticEntries, ...toolEntries];
}
