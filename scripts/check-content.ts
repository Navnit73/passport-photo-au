// Guards against keyword cannibalisation: every page (and the homepage) owns a
// distinct primary keyword, title and H1, and every related link resolves.
// Run: npm run check:content
import assert from "node:assert/strict";

import { landingPageBySlug, landingPages } from "@/content";

const HOMEPAGE_KEYWORD = "passport photo maker online";

const seen = new Map<string, string>([[HOMEPAGE_KEYWORD, "/"]]);
for (const page of landingPages) {
  for (const [field, value] of [
    ["primaryKeyword", page.primaryKeyword],
    ["metaTitle", page.metaTitle],
    ["h1", page.h1],
  ] as const) {
    const key = value.trim().toLowerCase();
    const owner = seen.get(key);
    assert(!owner || owner === `/${page.slug}`, `${field} "${value}" on /${page.slug} is already used by ${owner}`);
    seen.set(key, `/${page.slug}`);
  }
  for (const slug of page.related) {
    assert(landingPageBySlug.has(slug), `/${page.slug} links to missing page "${slug}"`);
    assert(slug !== page.slug, `/${page.slug} links to itself`);
  }
}
assert.equal(landingPageBySlug.size, landingPages.length, "duplicate slug");

console.log(`ok: ${landingPages.length} pages, no shared keywords, titles or H1s`);
