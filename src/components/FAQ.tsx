import Link from "next/link";
import { ArrowUpRight, Plus } from "lucide-react";

import type { FaqItem, FaqVariant } from "@/content/types";

type Props = {
  faqs: FaqItem[];
  variant: FaqVariant;
  heading?: string;
  intro?: string;
  linkLabel?: string;
  linkHref?: string;
};

function FaqList({ faqs, twoColumn = false }: { faqs: FaqItem[]; twoColumn?: boolean }) {
  return (
    <div className={twoColumn ? "grid gap-3 md:grid-cols-2" : "divide-y divide-[var(--line)] rounded-2xl border border-[var(--line)] bg-white/80 px-5"}>
      {faqs.map((faq) => (
        <details
          key={faq.question}
          className={
            twoColumn
              ? "faq-item rounded-2xl border border-[var(--line)] bg-white/80 px-4"
              : "faq-item group"
          }
        >
          <summary className="faq-summary">
            <span className="text-left text-[15px] font-bold leading-6 text-[var(--ink)]">
              {faq.question}
            </span>
            <Plus
              className="faq-plus h-5 w-5 shrink-0 text-[var(--accent)]"
              aria-hidden="true"
            />
          </summary>
          <div className="pb-5 pr-8 text-sm leading-7 text-[var(--muted)]">{faq.answer}</div>
        </details>
      ))}
    </div>
  );
}

export function FAQ({
  faqs,
  variant,
  heading = "Questions to check before you upload",
  intro = "Short answers about the photo, the engine and what the issuing authority still decides.",
  linkLabel = "Browse the full FAQ hub",
  linkHref = "/faq",
}: Props) {
  if (variant === "cards") {
    return (
      <section id="faq" aria-labelledby="faq-heading" className="scroll-mt-24 py-16 sm:py-20">
        <div className="shell">
          <div className="max-w-3xl">
            <p className="eyebrow">FAQ</p>
            <h2 id="faq-heading" className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-[var(--ink)] sm:text-4xl">
              {heading}
            </h2>
            <p className="mt-3 text-sm leading-6 text-[var(--muted)]">{intro}</p>
          </div>
          <div className="mt-8">
            <FaqList faqs={faqs} twoColumn />
          </div>
          <Link href={linkHref} className="text-link mt-6 inline-flex items-center gap-1.5 text-sm">
            {linkLabel}
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    );
  }

  if (variant === "split") {
    return (
      <section id="faq" aria-labelledby="faq-heading" className="scroll-mt-24 bg-[var(--soft)] py-16 sm:py-20">
        <div className="shell grid gap-10 lg:grid-cols-[0.74fr_1.26fr]">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <p className="eyebrow">FAQ</p>
            <h2 id="faq-heading" className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-[var(--ink)] sm:text-4xl">
              {heading}
            </h2>
            <p className="mt-3 max-w-md text-sm leading-6 text-[var(--muted)]">{intro}</p>
            <Link href={linkHref} className="btn-secondary mt-6">
              {linkLabel}
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
          <FaqList faqs={faqs} />
        </div>
      </section>
    );
  }

  return (
    <section id="faq" aria-labelledby="faq-heading" className="scroll-mt-24 py-16 sm:py-20">
      <div className="shell">
        <div className="mx-auto max-w-3xl text-center">
          <p className="eyebrow justify-center">FAQ</p>
          <h2 id="faq-heading" className="mt-3 text-3xl font-semibold tracking-[-0.03em] text-[var(--ink)] sm:text-4xl">
            {heading}
          </h2>
          <p className="mt-3 text-sm leading-6 text-[var(--muted)]">{intro}</p>
        </div>
        <div className="mx-auto mt-8 max-w-3xl">
          <FaqList faqs={faqs} />
        </div>
        <div className="mt-6 text-center">
          <Link href={linkHref} className="text-link text-sm">
            {linkLabel}
          </Link>
        </div>
      </div>
    </section>
  );
}
