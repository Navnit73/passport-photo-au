import { BadgeCheck, Landmark, LockKeyhole, ShieldCheck } from "lucide-react";

import { TrustBadges } from "@/components/TrustBadges";
import type { LandingPage } from "@/content/types";

const items = [
  {
    key: "guarantee",
    label: "Guarantee",
    Icon: BadgeCheck,
  },
  {
    key: "privacy",
    label: "Privacy",
    Icon: LockKeyhole,
  },
  {
    key: "acceptance",
    label: "Acceptance assurance",
    Icon: Landmark,
  },
] as const;

export function TrustSection({ page }: { page: LandingPage }) {
  const trust = page.trust;
  const content = {
    guarantee: trust.guaranteeText,
    privacy: trust.privacyText,
    acceptance: trust.acceptanceText,
  };
  const headingId = "trust-heading";

  if (trust.variant === "band") {
    return (
      <section id="trust" aria-labelledby={headingId} className="scroll-mt-24 py-16 sm:py-20">
        <div className="shell">
          <div className="overflow-hidden rounded-[2rem] border border-[var(--line)] bg-white/75">
            <div className="grid gap-6 border-b border-[var(--line)] bg-[var(--ink)] p-6 text-[var(--paper)] sm:p-8 lg:grid-cols-[1fr_1fr] lg:items-end">
              <div>
                <p className="text-[11px] font-semibold text-[var(--accent-2)]">
                  {trust.eyebrow}
                </p>
                <h2 id={headingId} className="mt-3 max-w-2xl text-3xl font-semibold tracking-[-0.025em] sm:text-4xl">
                  {trust.heading}
                </h2>
              </div>
              <p className="max-w-md text-sm leading-7 text-white/65">
                Trust here means knowing exactly what the engine checked, what it did not, and
                who makes the final decision.
              </p>
            </div>
            <div className="grid divide-y divide-[var(--line)] md:grid-cols-3 md:divide-x md:divide-y-0">
              {items.map(({ key, label, Icon }) => (
                <div key={key} className="p-5 sm:p-6">
                  <div className="flex items-center gap-2">
                    <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[var(--soft)] text-[var(--accent)]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <h3 className="text-xs font-semibold text-[var(--ink)]">
                      {label}
                    </h3>
                  </div>
                  <p className="mt-3 text-sm leading-6 text-[var(--muted)]">{content[key]}</p>
                </div>
              ))}
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--line)] px-5 py-4 sm:px-6">
              <p className="text-xs text-[var(--muted)]">{trust.guaranteeTitle}</p>
              <TrustBadges />
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (trust.variant === "statement") {
    return (
      <section id="trust" aria-labelledby={headingId} className="scroll-mt-24 py-16 sm:py-20">
        <div className="shell">
          <div className="mx-auto max-w-4xl text-center">
            <p className="eyebrow justify-center">{trust.eyebrow}</p>
            <h2 id={headingId} className="mt-4 text-4xl font-semibold leading-[1.02] tracking-[-0.03em] text-[var(--ink)] sm:text-5xl">
              {trust.heading}
            </h2>
            <p className="mt-5 text-base leading-8 text-[var(--muted)]">{trust.acceptanceText}</p>
          </div>
          <div className="mx-auto mt-9 max-w-4xl overflow-hidden rounded-[1.75rem] border border-[var(--line)] bg-white/75">
            {items.map(({ key, label, Icon }) => (
              <div
                key={key}
                className="grid gap-2 border-b border-[var(--line)] p-5 last:border-b-0 sm:grid-cols-[11rem_1fr] sm:gap-8 sm:p-6"
              >
                <div className="flex items-center gap-2">
                  <Icon className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                  <h3 className="text-xs font-semibold text-[var(--ink)]">
                    {label}
                  </h3>
                </div>
                <p className="text-sm leading-6 text-[var(--muted)]">{content[key]}</p>
              </div>
            ))}
          </div>
          <div className="mt-6 flex justify-center">
            <TrustBadges />
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="trust" aria-labelledby={headingId} className="scroll-mt-24 bg-[var(--soft)] py-16 sm:py-20">
      <div className="shell">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <p className="eyebrow">{trust.eyebrow}</p>
            <h2 id={headingId} className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-[var(--ink)] sm:text-4xl">
              {trust.heading}
            </h2>
          </div>
          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-[var(--line)] bg-white/70 px-3 py-1.5 text-xs font-semibold text-[var(--muted)]">
            <ShieldCheck className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" />
            {trust.guaranteeTitle}
          </span>
        </div>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {items.map(({ key, label, Icon }) => (
            <div key={key} className="rounded-[1.4rem] border border-[var(--line)] bg-white/75 p-5">
              <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[var(--soft)] text-[var(--accent)]">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <h3 className="mt-4 text-sm font-semibold text-[var(--ink)]">
                {label}
              </h3>
              <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{content[key]}</p>
            </div>
          ))}
        </div>
        <div className="mt-6 flex justify-center">
          <TrustBadges />
        </div>
      </div>
    </section>
  );
}
