import { LazyPhotoStudio } from "@/components/tool/LazyPhotoStudio";
import type { LandingPage } from "@/content/types";
import type { AuPhotoSpec, CountryOption } from "@/lib/photo-types";

const backgroundByVariant: Record<string, string> = {
  card: "",
  editorial: "bg-[var(--soft)]",
  studio: "",
  minimal: "",
  playful: "bg-[var(--soft)]",
  print: "bg-[var(--soft)]",
  dark: "",
};

const widthByVariant: Record<string, string> = {
  card: "max-w-4xl",
  editorial: "max-w-5xl",
  studio: "max-w-5xl",
  minimal: "max-w-5xl",
  playful: "max-w-4xl",
  print: "max-w-5xl",
  dark: "max-w-5xl",
};

export function ToolSection({
  page,
  spec,
  countries,
}: {
  page: LandingPage;
  spec: AuPhotoSpec | null;
  countries: CountryOption[];
}) {
  return (
    <section
      id="tool-section"
      className={`scroll-mt-20 py-10 sm:py-16 ${backgroundByVariant[page.tool.variant] ?? ""}`}
    >
      <div className="shell">
        <div className={`mx-auto ${widthByVariant[page.tool.variant] ?? "max-w-4xl"}`}>
          <LazyPhotoStudio
            spec={spec}
            countries={countries}
            uploaderHeading={page.tool.heading}
            uploaderSubheading={page.tool.subheading}
            variant={page.tool.variant}
          />
        </div>
      </div>
    </section>
  );
}
