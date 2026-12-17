import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";

import { TrustBadges } from "@/components/TrustBadges";
import type { LandingPage } from "@/content/types";

function Perks() {
  return (
    <ul className="space-y-2.5 text-sm leading-6">
      {[
        "Digital JPEG at the live AU size",
        "4 × 6 print sheet with four copies",
        "No account, no watermark",
        "Engine checks shown before download",
      ].map((item) => (
        <li key={item} className="flex items-start gap-2">
          <Check className="mt-1 h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
          {item}
        </li>
      ))}
    </ul>
  );
}

export function CTASection({ page }: { page: LandingPage }) {
  const { final } = page;

  if (final.variant === "bold") {
    return (
      <section id="start" className="relative scroll-mt-24 overflow-hidden bg-[var(--accent)] text-[var(--on-accent)]">
        <div className="shell relative py-16 sm:py-20">
          <div className="grid items-center gap-10 lg:grid-cols-[1.3fr_0.7fr]">
            <div>
              <p className="inline-flex items-center rounded-full border border-white/25 px-3 py-1.5 text-[11px] font-semibold text-white/85">
                {final.eyebrow}
              </p>
              <h2 className="mt-5 max-w-3xl text-4xl font-semibold tracking-[-0.03em] sm:text-5xl">
                {final.heading}
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-7 text-white/80">{final.body}</p>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <Link href="#photo-tool" className="btn-light">
                  {final.ctaLabel}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <Link href="/how-it-works" className="text-sm font-bold text-white/80 underline decoration-white/30 underline-offset-4 hover:text-white">
                  See how it works
                </Link>
              </div>
              <TrustBadges tone="dark" className="mt-7" />
            </div>
            <div className="rounded-3xl border border-white/20 bg-white/10 p-6 backdrop-blur-sm">
              <p className="text-xs font-semibold text-white/65">
                One upload, two useful files
              </p>
              <div className="mt-4 text-white">
                <Perks />
              </div>
              <p className="mt-5 text-xs leading-5 text-white/65">
                Final acceptance is decided by the issuing authority. Check its current
                instructions before you lodge.
              </p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (final.variant === "split") {
    return (
      <section id="start" className="scroll-mt-24 py-16 sm:py-20">
        <div className="shell">
          <div className="relative overflow-hidden rounded-[2.25rem] border border-[var(--line)] bg-[var(--ink)] p-7 text-[var(--paper)] sm:p-10">
            <div className="relative grid items-center gap-8 lg:grid-cols-[1.1fr_0.9fr]">
              <div>
                <p className="text-[11px] font-semibold text-[var(--accent-2)]">
                  {final.eyebrow}
                </p>
                <h2 className="mt-4 text-3xl font-semibold tracking-[-0.025em] sm:text-5xl">
                  {final.heading}
                </h2>
                <p className="mt-4 max-w-xl text-sm leading-7 text-white/70">{final.body}</p>
              </div>
              <div className="rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-sm">
                <p className="text-sm font-bold">Ready to try it?</p>
                <p className="mt-2 text-sm leading-6 text-white/65">
                  Nothing is uploaded until you choose a photo. There is no account
                  and no waiting room.
                </p>
                <Link href="#photo-tool" className="btn-primary mt-5 bg-[var(--accent-2)] text-[var(--ink)]">
                  {final.ctaLabel}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="start" className="scroll-mt-24 py-16 sm:py-20">
      <div className="shell">
        <div className="relative overflow-hidden rounded-[2rem] border border-[var(--line)] bg-[var(--soft)] px-6 py-10 text-center sm:px-10">
          <div className="relative">
            <p className="eyebrow justify-center">{final.eyebrow}</p>
            <h2 className="mx-auto mt-3 max-w-3xl text-3xl font-semibold tracking-[-0.025em] text-[var(--ink)] sm:text-4xl">
              {final.heading}
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-[var(--muted)]">{final.body}</p>
            <Link href="#photo-tool" className="btn-primary mt-6">
              {final.ctaLabel}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <div className="mt-6 flex justify-center">
              <TrustBadges />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
