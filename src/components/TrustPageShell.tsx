import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";
import { ChevronRight, Clock3, Mail, ShieldCheck } from "lucide-react";

import { Breadcrumbs } from "@/components/Breadcrumbs";
import { JsonLd } from "@/components/seo/JsonLd";
import { legalLinks, trustPageLinks, business, site, siteUrl } from "@/lib/site";
import { breadcrumbSchema } from "@/lib/schema";

const trustTheme = {
  "--paper": "#F4EFE3",
  "--ink": "#10251E",
  "--accent": "#0F5D46",
  "--accent-2": "#D7F171",
  "--on-accent": "#FFFFFF",
} as CSSProperties;

const allTrustLinks = [...trustPageLinks, ...legalLinks];

type Props = {
  current: string;
  title: string;
  intro: string;
  lastUpdated?: string;
  children: ReactNode;
  wide?: boolean;
  prose?: boolean;
  pageType?: "WebPage" | "AboutPage" | "ContactPage" | "FAQPage" | "CollectionPage";
};

export function TrustPageShell({
  current,
  title,
  intro,
  lastUpdated = site.lastUpdated,
  children,
  wide = false,
  prose = true,
  pageType = "WebPage",
}: Props) {
  const pageUrl = `${siteUrl}${current}`;

  return (
    <div className="site-page" style={trustTheme}>
      <Breadcrumbs label={title} />
      <section className="bg-[#0B2E25] text-[#F4EFE3]">
        <div className="shell py-12 sm:py-16">
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
            <div className="max-w-3xl">
              <p className="inline-flex items-center gap-2 text-[11px] font-semibold text-[#D7F171]">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                Trust &amp; transparency
              </p>
              <h1 className="mt-4 text-4xl font-semibold tracking-[-0.03em] text-[#F7F1E5] sm:text-5xl">
                {title}
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-7 text-white/65">{intro}</p>
            </div>
            <div className="inline-flex items-center gap-2 self-start rounded-full border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-white/60 lg:self-end">
              <Clock3 className="h-3.5 w-3.5" aria-hidden="true" />
              Last updated {lastUpdated}
            </div>
          </div>
        </div>
      </section>

      <div className="shell grid gap-8 py-10 sm:py-14 lg:grid-cols-[15rem_1fr] lg:gap-12">
        <aside>
          <nav
            aria-label="Trust and policy pages"
            className="flex gap-2 overflow-x-auto pb-2 lg:sticky lg:top-24 lg:flex-col lg:overflow-visible lg:pb-0"
          >
            {allTrustLinks.map((link) => {
              const active = link.href === current;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`flex shrink-0 items-center justify-between gap-2 rounded-full px-3.5 py-2 text-xs font-bold transition-colors lg:rounded-xl lg:px-3 ${
                    active
                      ? "bg-[#0B2E25] text-[#F4EFE3]"
                      : "border border-[#14261f]/10 bg-white/60 text-[#4A5B51] hover:border-[#0F5D46]/40 hover:text-[#0F5D46]"
                  }`}
                >
                  {link.label}
                  <ChevronRight
                    className={`hidden h-3.5 w-3.5 lg:block ${active ? "text-[#D7F171]" : "text-current opacity-40"}`}
                    aria-hidden="true"
                  />
                </Link>
              );
            })}
          </nav>
          <div className="mt-6 hidden rounded-2xl border border-[#14261f]/10 bg-white/60 p-4 lg:block">
            <p className="text-[11px] font-semibold text-[#5C6B63]">
              Need a hand?
            </p>
            <p className="mt-2 text-xs leading-5 text-[#5C6B63]">
              Email us and include the page URL and result ID where relevant.
            </p>
            <a
              href={`mailto:${business.email}`}
              className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold text-[#0F5D46] underline underline-offset-4"
            >
              <Mail className="h-3.5 w-3.5" aria-hidden="true" />
              {business.email}
            </a>
          </div>
        </aside>

        <div className={`min-w-0 ${wide ? "max-w-5xl" : "max-w-3xl"}`}>
          <div className={`rounded-[1.75rem] border border-[#14261f]/10 bg-white/75 p-5 sm:p-8 lg:p-10 ${prose ? "legal-prose" : ""}`}>
            {children}
          </div>
          <div className="mt-5 flex flex-col gap-2 text-xs leading-5 text-[#5C6B63] sm:flex-row sm:items-center sm:justify-between">
            <p>
              {site.name} is independent of the Australian Government. We do not provide
              migration, legal or document-verification advice.
            </p>
            <Link href="/contact" className="font-bold text-[#0F5D46] underline underline-offset-4">
              Contact us
            </Link>
          </div>
        </div>
      </div>

      <JsonLd
        data={[
          {
            "@type": pageType,
            "@id": `${pageUrl}#page`,
            name: title,
            description: intro,
            url: pageUrl,
            isPartOf: { "@id": `${siteUrl}/#website` },
            about: { "@id": `${siteUrl}/#organization` },
            inLanguage: "en-AU",
            dateModified: "2026-12-17",
          },
          breadcrumbSchema([
            { name: "Home", url: siteUrl },
            { name: title, url: pageUrl },
          ]),
        ]}
      />
    </div>
  );
}
