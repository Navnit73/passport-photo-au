import { SampleResult } from "@/components/hero/SampleResult";
import { LazyPhotoStudio } from "@/components/tool/LazyPhotoStudio";
import type { LandingPage } from "@/content/types";
import type { AuPhotoSpec, CountryOption } from "@/lib/photo-types";

/** Hero with the photo tool built in, laid out like the home page hero: copy and example left, tool right. */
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
    <section aria-labelledby="page-title" className="bg-white text-[var(--ink)]">
      <div className="shell grid gap-8 pb-10 pt-8 sm:pb-16 sm:pt-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,30rem)] lg:items-center lg:gap-16 lg:py-20 xl:grid-cols-[minmax(0,1fr)_minmax(0,32rem)]">
        <div>
          <p className="text-sm font-medium text-[var(--accent)]">{hero.eyebrow}</p>
          <h1
            id="page-title"
            className="mt-4 max-w-xl text-[2.25rem] font-semibold leading-[1.05] tracking-[-0.03em] sm:text-5xl lg:text-[3.5rem]"
          >
            {hero.h1}
          </h1>
          <p className="mt-4 max-w-lg text-base leading-7 text-[var(--muted)]">{hero.subheading}</p>
          <SampleResult spec={spec} className="mt-10" />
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
