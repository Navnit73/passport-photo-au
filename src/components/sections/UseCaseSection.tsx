import {
  Check,
  ExternalLink,
  FileText,
  Info,
  Users,
} from "lucide-react";

import type { LandingPage, UseCaseData } from "@/content/types";

function AudienceList({ items, tone = "light" }: { items: string[]; tone?: "light" | "card" }) {
  return (
    <ul className={tone === "card" ? "grid gap-3 sm:grid-cols-3" : "mt-5 space-y-2.5"}>
      {items.map((item) => (
        <li
          key={item}
          className={
            tone === "card"
              ? "rounded-2xl border border-[var(--line)] bg-white/80 p-4 text-sm font-semibold leading-6 text-[var(--ink)]"
              : "flex items-start gap-2.5 text-sm leading-6 text-[var(--ink)]"
          }
        >
          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--soft)] text-[var(--accent)]">
            <Check className="h-3 w-3" aria-hidden="true" />
          </span>
          {item}
        </li>
      ))}
    </ul>
  );
}

function DocumentPanel({ data }: { data: UseCaseData }) {
  return (
    <div className="rounded-[1.5rem] border border-[var(--line)] bg-white/85 p-5">
      <div className="flex items-center gap-2 text-[11px] font-semibold text-[var(--accent)]">
        <FileText className="h-4 w-4" aria-hidden="true" />
        The exact document
      </div>
      <p className="mt-3 text-xl font-bold leading-tight tracking-[-0.02em] text-[var(--ink)]">
        {data.documentName}
      </p>
      <p className="mt-3 text-xs font-semibold text-[var(--muted)]">
        Issuing authority
      </p>
      <a
        href={data.authorityUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="text-link mt-1 inline-flex items-start gap-1.5 text-sm"
      >
        {data.authority}
        <ExternalLink className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
      </a>
      <p className="mt-4 text-xs leading-5 text-[var(--muted)]">
        This tool is independent and does not lodge the application. The authority&apos;s page
        opens in a new tab.
      </p>
    </div>
  );
}

function Caveat({ text }: { text: string }) {
  return (
    <div className="rounded-[1.5rem] border border-[#E4C26D] bg-[#FFF7E4] p-5 text-[#3B2A05]">
      <p className="flex items-center gap-2 text-[11px] font-semibold text-[#7A5400]">
        <Info className="h-4 w-4" aria-hidden="true" />
        Read this before uploading
      </p>
      <p className="mt-2 text-sm leading-6">{text}</p>
    </div>
  );
}

function BulletCards({ data }: { data: UseCaseData }) {
  return (
    <div className="grid gap-3 md:grid-cols-3">
      {data.bullets.map((bullet) => (
        <div key={bullet.title} className="rounded-2xl border border-[var(--line)] bg-white/70 p-4">
          <h3 className="text-sm font-semibold text-[var(--ink)]">{bullet.title}</h3>
          <p className="mt-2 text-xs leading-5 text-[var(--muted)]">{bullet.text}</p>
        </div>
      ))}
    </div>
  );
}

function Sources({ page }: { page: LandingPage }) {
  return (
    <div className="mt-6">
      <p className="text-[11px] font-semibold text-[var(--muted)]">
        Official sources
      </p>
      <ul className="mt-2 space-y-1.5">
        {page.sources.map((source) => (
          <li key={source.url}>
            <a
              href={source.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs font-semibold leading-5 text-[var(--accent)] underline decoration-[var(--accent)]/30 underline-offset-4 hover:decoration-[var(--accent)]"
            >
              {source.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function UseCaseSection({ page }: { page: LandingPage }) {
  const data = page.useCase;

  if (data.variant === "cards") {
    return (
      <section id="use-case" aria-labelledby="use-case-heading" className="scroll-mt-24 bg-[var(--soft)] py-16 sm:py-20">
        <div className="shell">
          <div className="max-w-3xl">
            <p className="eyebrow">{data.eyebrow}</p>
            <h2 id="use-case-heading" className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-[var(--ink)] sm:text-4xl">
              {data.heading}
            </h2>
            <p className="mt-4 text-base leading-7 text-[var(--muted)]">{data.body}</p>
          </div>
          <div className="mt-7">
            <AudienceList items={data.audience} tone="card" />
          </div>
          <div className="mt-6 grid gap-5 lg:grid-cols-[0.85fr_1.15fr]">
            <DocumentPanel data={data} />
            <Caveat text={data.caveat} />
          </div>
          <div className="mt-6">
            <BulletCards data={data} />
          </div>
          <Sources page={page} />
        </div>
      </section>
    );
  }

  if (data.variant === "editorial") {
    return (
      <section id="use-case" aria-labelledby="use-case-heading" className="scroll-mt-24 py-16 sm:py-20">
        <div className="shell">
          <div className="border-t-2 border-[var(--ink)] pt-6">
            <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
              <div>
                <p className="eyebrow">{data.eyebrow}</p>
                <h2 id="use-case-heading" className="mt-3 text-4xl font-semibold leading-[1.02] tracking-[-0.03em] text-[var(--ink)] sm:text-5xl">
                  {data.heading}
                </h2>
              </div>
              <div className="lg:pt-7">
                <p className="text-lg leading-8 text-[var(--ink)]">{data.body}</p>
                <AudienceList items={data.audience} />
              </div>
            </div>
          </div>
          <div className="mt-9 grid gap-5 lg:grid-cols-[0.9fr_1.1fr]">
            <DocumentPanel data={data} />
            <Caveat text={data.caveat} />
          </div>
          <div className="mt-6">
            <BulletCards data={data} />
          </div>
          <Sources page={page} />
        </div>
      </section>
    );
  }

  if (data.variant === "stack") {
    return (
      <section id="use-case" aria-labelledby="use-case-heading" className="scroll-mt-24 py-16 sm:py-20">
        <div className="shell">
          <div className="rounded-[1.75rem] border border-[var(--line)] bg-white/65 p-6 sm:p-8">
            <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
              <div>
                <p className="eyebrow">{data.eyebrow}</p>
                <h2 id="use-case-heading" className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-[var(--ink)] sm:text-4xl">
                  {data.heading}
                </h2>
                <div className="mt-5">
                  <AudienceList items={data.audience} />
                </div>
              </div>
              <div>
                <p className="text-base leading-7 text-[var(--muted)]">{data.body}</p>
                <div className="mt-6">
                  <DocumentPanel data={data} />
                </div>
              </div>
            </div>
          </div>
          <div className="mt-6 grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
            <BulletCards data={data} />
            <Caveat text={data.caveat} />
          </div>
          <Sources page={page} />
        </div>
      </section>
    );
  }

  return (
    <section id="use-case" aria-labelledby="use-case-heading" className="scroll-mt-24 py-16 sm:py-20">
      <div className="shell">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <p className="eyebrow">{data.eyebrow}</p>
            <h2 id="use-case-heading" className="mt-3 max-w-2xl text-3xl font-semibold tracking-[-0.025em] text-[var(--ink)] sm:text-4xl">
              {data.heading}
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-7 text-[var(--muted)]">{data.body}</p>
            <div className="mt-6 flex items-center gap-2 text-[11px] font-semibold text-[var(--muted)]">
              <Users className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
              Who it suits
            </div>
            <AudienceList items={data.audience} />
            <Sources page={page} />
          </div>
          <div className="space-y-5">
            <DocumentPanel data={data} />
            <Caveat text={data.caveat} />
          </div>
        </div>
        <div className="mt-7">
          <BulletCards data={data} />
        </div>
      </div>
    </section>
  );
}
