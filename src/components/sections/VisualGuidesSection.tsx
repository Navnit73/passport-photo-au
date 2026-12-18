import Image from "next/image";

import type { LandingPage } from "@/content/types";

export function VisualGuidesSection({ page }: { page: LandingPage }) {
  const visuals = page.visuals;
  if (!visuals?.items.length) return null;

  return (
    <section
      id="visual-guides"
      aria-labelledby="visual-guides-heading"
      className="scroll-mt-24 bg-[var(--paper)] py-16 sm:py-20"
    >
      <div className="shell">
        <div className="max-w-3xl">
          <p className="eyebrow">{visuals.eyebrow}</p>
          <h2
            id="visual-guides-heading"
            className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-[var(--ink)] sm:text-4xl"
          >
            {visuals.heading}
          </h2>
          <p className="mt-3 text-base leading-7 text-[var(--muted)]">
            {visuals.intro}
          </p>
        </div>

        <div className="mt-9 grid gap-6 md:grid-cols-2">
          {visuals.items.map((item) => (
            <figure
              key={item.src}
              className="overflow-hidden rounded-[1.5rem] bg-[var(--paper)]"
            >
              <div className="relative w-full bg-white" style={{ aspectRatio: `${item.width} / ${item.height}` }}>
                <Image
                  src={item.src}
                  alt={item.alt}
                  width={item.width}
                  height={item.height}
                  sizes="(max-width: 768px) 94vw, 46vw"
                  className="h-full w-full object-contain"
                />
              </div>
              <figcaption className="bg-[var(--paper)] px-5 py-4">
                <h3 className="text-base font-semibold tracking-tight text-[var(--ink)]">
                  {item.title}
                </h3>
                <p className="mt-1 text-sm leading-6 text-[var(--muted)]">
                  {item.caption}
                </p>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
