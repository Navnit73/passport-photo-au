import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import type { LandingPage } from "@/content/types";
import { getRelatedPages } from "@/content";

const clusterLabels: Record<string, string> = {
  passport: "Passport",
  visa: "Visa",
  citizenship: "Citizenship",
  licence: "Licence",
  card: "Card",
  family: "Family",
  tool: "Photo tool",
};

export function RelatedTools({ page }: { page: LandingPage }) {
  const related = getRelatedPages(page);
  if (!related.length) return null;

  return (
    <section id="related-tools" aria-labelledby="related-heading" className="scroll-mt-24 py-16 sm:py-20">
      <div className="shell">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow">Keep going</p>
            <h2 id="related-heading" className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-[var(--ink)]">
              Related Australian photo tools
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-6 text-[var(--muted)]">
            Each page has its own document angle and design. Pick the one that matches the form
            in front of you.
          </p>
        </div>
        <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((item) => (
            <Link
              key={item.slug}
              href={`/${item.slug}`}
              className="group flex flex-col rounded-[1.35rem] border border-[var(--line)] bg-white/70 p-5 transition-[transform,border-color,background-color] hover:border-[var(--accent)] hover:bg-white"
            >
              <div className="flex items-start justify-between gap-3">
                <span className="text-[11px] font-semibold text-[var(--accent)]">
                  {clusterLabels[item.cluster] ?? item.cluster}
                </span>
                <ArrowUpRight className="h-4 w-4 text-[var(--muted)] transition-transform group- group-hover:translate-x-0.5 group-hover:text-[var(--accent)]" aria-hidden="true" />
              </div>
              <h3 className="mt-3 text-lg font-bold leading-tight tracking-tight text-[var(--ink)]">
                {item.h1}
              </h3>
              <p className="mt-2 line-clamp-2 text-xs leading-5 text-[var(--muted)]">
                {item.hero.subheading}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
