import Link from "next/link";
import { ArrowRight, CircleCheckBig } from "lucide-react";

import type { LandingPage } from "@/content/types";

const copy = {
  steps: {
    heading: "From portrait to finished photo in three steps",
    intro: "The product flow is short on purpose: choose a photo, let the engine crop and check it, then download.",
  },
  timeline: {
    heading: "A straight line from upload to download",
    intro: "No design choices to make. The AU engine handles the size, crop and checks; you decide which file to save.",
  },
  cards: {
    heading: "Three steps. No studio queue.",
    intro: "The same product workflow runs for every document on this site, with the live AU spec doing the measuring.",
  },
};

export function HowItWorks({ page }: { page: LandingPage }) {
  const variant = page.howVariant;
  const text = copy[variant];

  return (
    <section
      id="how-it-works"
      aria-labelledby="how-heading"
      className={`scroll-mt-24 py-16 sm:py-20 ${variant === "timeline" ? "bg-[var(--soft)]" : ""}`}
    >
      <div className="shell">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow">How it works</p>
            <h2 id="how-heading" className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-[var(--ink)] sm:text-4xl">
              {text.heading}
            </h2>
            <p className="mt-3 text-sm leading-6 text-[var(--muted)]">{text.intro}</p>
          </div>
          <Link href="#photo-tool" className="btn-secondary w-fit">
            Start with a photo
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        {variant === "timeline" ? (
          <ol className="relative mt-9 space-y-4 border-l border-[var(--line)] pl-6 sm:pl-8">
            {page.how.map((step, index) => (
              <li key={step.title} className="relative">
                <span className="absolute -left-[3.05rem] top-0 flex h-9 w-9 items-center justify-center rounded-full border border-[var(--line)] bg-white text-xs font-semibold text-[var(--accent)] sm:-left-[3.8rem]">
                  0{index + 1}
                </span>
                <div className="rounded-2xl border border-[var(--line)] bg-white/80 p-4 sm:p-5">
                  <h3 className="text-base font-semibold text-[var(--ink)]">{step.title}</h3>
                  <p className="mt-1.5 text-sm leading-6 text-[var(--muted)]">{step.text}</p>
                </div>
              </li>
            ))}
          </ol>
        ) : variant === "cards" ? (
          <div className="mt-9 grid gap-4 md:grid-cols-3">
            {page.how.map((step, index) => (
              <div key={step.title} className="relative overflow-hidden rounded-[1.5rem] border border-[var(--line)] bg-white/80 p-6">
                <span className="text-6xl font-semibold leading-none tracking-[-0.03em] text-[var(--accent-2)]" aria-hidden="true">
                  0{index + 1}
                </span>
                <h3 className="mt-5 text-lg font-semibold text-[var(--ink)]">{step.title}</h3>
                <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{step.text}</p>
              </div>
            ))}
          </div>
        ) : (
          <div className="mt-9 grid gap-4 md:grid-cols-3">
            {page.how.map((step, index) => (
              <div key={step.title} className="relative rounded-[1.5rem] border border-[var(--line)] bg-white/70 p-5">
                <div className="flex items-center gap-2">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--accent)] text-xs font-semibold text-[var(--on-accent)]">
                    0{index + 1}
                  </span>
                  {index < page.how.length - 1 ? (
                    <span className="hidden h-px flex-1 bg-[var(--line)] md:block" aria-hidden="true" />
                  ) : (
                    <CircleCheckBig className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                  )}
                </div>
                <h3 className="mt-4 text-base font-semibold text-[var(--ink)]">{step.title}</h3>
                <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{step.text}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
