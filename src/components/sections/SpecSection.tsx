import { ScanFace } from "lucide-react";

import { DocumentSpecCard } from "@/components/DocumentSpecCard";
import type { LandingPage } from "@/content/types";
import type { AuPhotoSpec } from "@/lib/photo-types";

export function SpecSection({
  page,
  spec,
}: {
  page: LandingPage;
  spec: AuPhotoSpec | null;
}) {
  const variant = page.specsVariant;

  return (
    <section id="specs" aria-labelledby="spec-heading" className="scroll-mt-24 py-16 sm:py-20">
      <div className="shell">
        {variant === "table" ? (
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
            <div className="lg:sticky lg:top-28">
              <p className="eyebrow">The live spec</p>
              <h2 id="spec-heading" className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-[var(--ink)] sm:text-4xl">
                The numbers, pulled from the Countries API
              </h2>
              <p className="mt-4 text-sm leading-7 text-[var(--muted)]">
                These are the values the photo engine uses for the {spec?.country.name ?? "selected"} configuration:
                print size, pixels, DPI, background, head height, eye line, format and file
                limits. If the API value changes, this section changes with it.
              </p>
              <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--paper)] px-3 py-1.5 text-xs font-semibold text-[var(--muted)]">
                <ScanFace className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                Used automatically for your upload
              </div>
            </div>
            <DocumentSpecCard spec={spec} variant={variant} />
          </div>
        ) : (
          <>
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-3xl">
                <p className="eyebrow">The live spec</p>
                <h2 id="spec-heading" className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-[var(--ink)] sm:text-4xl">
                  The numbers the engine checks
                </h2>
                <p className="mt-3 max-w-2xl text-sm leading-7 text-[var(--muted)]">
                  Print size, pixels, DPI, background, head height, eye line and file limits are
                  read from the Countries API — not typed into this page. The same values drive
                  the upload and download.
                </p>
              </div>
              <span className="w-fit rounded-full border border-[var(--line)] bg-[var(--paper)] px-3 py-1.5 text-xs font-semibold text-[var(--muted)]">
                Source: Countries API
              </span>
            </div>
            <div className="mt-7">
              <DocumentSpecCard spec={spec} variant={variant} />
            </div>
          </>
        )}
      </div>
    </section>
  );
}
