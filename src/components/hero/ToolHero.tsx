import { TrustBadges } from "@/components/TrustBadges";
import { LazyPhotoStudio } from "@/components/tool/LazyPhotoStudio";
import type { LandingPage } from "@/content/types";
import type { AuPhotoSpec, CountryOption } from "@/lib/photo-types";
import { resolveSpecText } from "@/lib/spec-format";

/** Hero with the photo tool built in: copy on the left, the tool card on the right. */
export function ToolHero({
  page,
  spec,
  countries,
}: {
  page: LandingPage;
  spec: AuPhotoSpec | null;
  countries: CountryOption[];
}) {
  const { hero, tool } = page;

  return (
    <section aria-labelledby="page-title" className="bg-[var(--paper)] text-[var(--ink)]">
      <div className="shell grid gap-8 pb-12 pt-6 sm:pb-16 sm:pt-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,30rem)] lg:items-center lg:gap-16 lg:py-16 xl:grid-cols-[minmax(0,1fr)_minmax(0,32rem)]">
        <div>
          <p className="text-sm font-medium text-[var(--accent)]">{hero.eyebrow}</p>
          <h1
            id="page-title"
            className="mt-4 max-w-xl text-[2.25rem] font-semibold leading-[1.05] tracking-[-0.03em] sm:text-5xl lg:text-[3.5rem]"
          >
            {hero.h1}
          </h1>
          <p className="mt-4 max-w-lg text-base leading-7 text-[var(--muted)]">{hero.subheading}</p>
          <TrustBadges className="mt-6" />

          {hero.chips.length > 0 ? (
            <dl className="mt-10 hidden max-w-lg grid-cols-3 gap-6 sm:grid">
              {hero.chips.map((chip) => (
                <div key={chip.label}>
                  <dt className="text-xs text-[var(--muted)]">{chip.label}</dt>
                  <dd className="mt-1 text-sm font-semibold tabular-nums text-[var(--ink)]">
                    {resolveSpecText(chip.value, spec)}
                  </dd>
                </div>
              ))}
            </dl>
          ) : null}
        </div>

        <LazyPhotoStudio
          countries={countries}
          defaultCountry={page.countryCode}
          uploaderHeading={tool.heading}
          uploaderSubheading={tool.subheading}
          variant="card"
        />
      </div>
    </section>
  );
}
