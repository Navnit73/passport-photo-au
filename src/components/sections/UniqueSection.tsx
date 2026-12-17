import Image from "next/image";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowUpRight,
  CheckCircle2,
  Dot,
  Info,
} from "lucide-react";

import type { LandingPage, UniqueItem } from "@/content/types";
import { demoPhotos } from "@/lib/photos";
import type { AuPhotoSpec } from "@/lib/photo-types";

const splitKinds = new Set([
  "family",
  "background",
  "printSheet",
  "measurements",
  "blueprint",
]);
const flowKinds = new Set(["workflow", "digital", "formSteps"]);

function ItemIcon({ item }: { item: UniqueItem }) {
  if (item.tone === "warning") {
    return <AlertTriangle className="h-4 w-4 text-amber-700" aria-hidden="true" />;
  }
  if (item.tone === "neutral") {
    return <Dot className="h-5 w-5 text-[var(--accent)]" aria-hidden="true" />;
  }
  return <CheckCircle2 className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />;
}

function FeatureItem({ item, compact = false }: { item: UniqueItem; compact?: boolean }) {
  const inner = (
    <>
      <div className="flex items-start justify-between gap-3">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--soft)]">
          <ItemIcon item={item} />
        </span>
        {item.href ? (
          <ArrowUpRight className="h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
        ) : item.meta ? (
          <span className="pt-1 text-[11px] font-semibold text-[var(--muted)]">
            {item.meta}
          </span>
        ) : null}
      </div>
      <h3 className="mt-3 text-base font-semibold leading-snug tracking-tight text-[var(--ink)]">
        {item.title}
      </h3>
      <p className="mt-1.5 text-sm leading-6 text-[var(--muted)]">{item.text}</p>
      {item.href && item.meta ? (
        <span className="mt-3 block text-[11px] font-semibold text-[var(--accent)]">
          {item.meta}
        </span>
      ) : null}
    </>
  );

  if (item.href) {
    return (
      <Link
        href={item.href}
        className="group block rounded-2xl border border-[var(--line)] bg-white/75 p-5 transition-[border-color,transform,background-color] hover:border-[var(--accent)] hover:bg-white"
      >
        {inner}
      </Link>
    );
  }

  return (
    <div className={`rounded-2xl border border-[var(--line)] bg-white/75 ${compact ? "p-4" : "p-5"}`}>
      {inner}
    </div>
  );
}

function Aside({ data }: { data: NonNullable<LandingPage["unique"]["aside"]> }) {
  return (
    <div className="rounded-[1.5rem] border border-[var(--line)] bg-[var(--ink)] p-5 text-[var(--paper)] sm:p-6">
      <div className="flex items-center gap-2 text-[11px] font-semibold text-[var(--accent-2)]">
        <Info className="h-4 w-4" aria-hidden="true" />
        {data.title}
      </div>
      <p className="mt-3 text-sm leading-6 text-white/75">{data.text}</p>
      {data.bullets?.length ? (
        <ul className="mt-4 space-y-2 border-t border-white/15 pt-4">
          {data.bullets.map((bullet) => (
            <li key={bullet} className="flex items-start gap-2 text-xs leading-5 text-white/70">
              <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent-2)]" aria-hidden="true" />
              {bullet}
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

function Visual({
  page,
  spec,
}: {
  page: LandingPage;
  spec: AuPhotoSpec | null;
}) {
  const kind = page.unique.kind;
  const photo = demoPhotos[page.hero.photo];

  if (kind === "printSheet") {
    return (
      <div className="rounded-[1.5rem] border border-[var(--line)] bg-white p-4 shadow-[0_28px_60px_-40px_rgba(0,0,0,0.55)]">
        <div className="mb-3 flex items-center justify-between text-[11px] font-semibold text-[var(--muted)]">
          <span>4 × 6 in</span>
          <span>300 DPI</span>
        </div>
        <div className="grid grid-cols-2 gap-2">
          {[0, 1, 2, 3].map((i) => (
            <div key={i} className="relative aspect-[35/45] overflow-hidden bg-[#E9ECEF]">
              <Image
                src={photo.src}
                alt={`Demo print-sheet copy ${i + 1}`}
                fill
                sizes="(max-width: 768px) 40vw, 220px"
                className="object-cover"
              />
            </div>
          ))}
        </div>
        <p className="mt-3 text-center text-[11px] leading-4 text-[var(--muted)]">
          Four copies · cut marks on the real sheet
        </p>
      </div>
    );
  }

  if (kind === "measurements" || kind === "blueprint") {
    const width = spec?.photo_spec.width_mm ?? 35;
    const height = spec?.photo_spec.height_mm ?? 45;
    const pixels = spec
      ? `${spec.digital_requirements.required_resolution_px.width} × ${spec.digital_requirements.required_resolution_px.height}`
      : "413 × 531";
    return (
      <div className="rounded-[1.5rem] border border-[var(--line)] bg-white/80 p-5">
        <div className="flex items-stretch gap-3">
          <div className="flex w-8 flex-col items-center justify-between py-2 text-[11px] font-semibold text-[var(--accent)]">
            <span>{height} mm</span>
            <span className="h-full w-px bg-[var(--accent)]/30" aria-hidden="true" />
          </div>
          <div className="relative aspect-[35/45] flex-1 overflow-hidden border-2 border-[var(--accent)] bg-[var(--soft)]">
            <Image
              src={photo.src}
              alt={`Demo portrait used to show a ${width} by ${height} millimetre frame`}
              fill
              sizes="(max-width: 768px) 55vw, 280px"
              className="object-cover"
            />
            <span className="absolute left-2 top-2 rounded-full bg-black/65 px-2 py-0.5 text-[11px] font-bold text-white">
              Demo
            </span>
          </div>
        </div>
        <div className="mt-3 grid grid-cols-2 gap-2 text-center">
          <div className="rounded-xl bg-[var(--soft)] px-2 py-2">
            <p className="text-[11px] font-semibold text-[var(--muted)]">Width</p>
            <p className="text-sm font-semibold text-[var(--ink)]">{width} mm</p>
          </div>
          <div className="rounded-xl bg-[var(--soft)] px-2 py-2">
            <p className="text-[11px] font-semibold text-[var(--muted)]">Pixels</p>
            <p className="text-sm font-semibold text-[var(--ink)]">{pixels}</p>
          </div>
        </div>
        <p className="mt-3 text-xs leading-5 text-[var(--muted)]">
          The engine applies this frame after finding the face and calculating the crop.
        </p>
      </div>
    );
  }

  if (kind === "background") {
    return (
      <div className="rounded-[1.5rem] border border-[var(--line)] bg-white/80 p-5">
        <p className="text-[11px] font-semibold text-[var(--muted)]">
          The background rule, visually
        </p>
        <div className="mt-4 grid grid-cols-2 gap-3">
          {[
            { label: "Plain white", className: "bg-white" },
            { label: "Plain light grey", className: "bg-[#E8EAEC]" },
            { label: "Busy scene", className: "bg-[linear-gradient(135deg,#B7C4B0,#6B7C70_45%,#D9B38C_46%,#6B7C70_60%,#C9D3CB)]" },
            { label: "Replaced background", className: "bg-[linear-gradient(135deg,#DCE8B0,#9BC2A3)]" },
          ].map((swatch) => (
            <div key={swatch.label} className="rounded-xl border border-[var(--line)] p-2">
              <div className={`h-16 rounded-lg border border-black/10 ${swatch.className}`} />
              <p className="mt-2 text-[11px] font-bold leading-4 text-[var(--muted)]">{swatch.label}</p>
            </div>
          ))}
        </div>
        <p className="mt-3 text-xs leading-5 text-[var(--muted)]">
          For an Australian passport or visa photo, shoot against one of the plain options. A
          replaced background is an edit, even when the result looks neat.
        </p>
      </div>
    );
  }

  // family and any other split kind: a portrait card with a simple label.
  return (
    <div className="relative">
      <div className="relative aspect-[4/5] max-w-sm overflow-hidden rounded-[1.75rem] border border-[var(--line)] bg-[var(--soft)]">
        <Image
          src={photo.src}
          alt={photo.alt}
          fill
          sizes="(max-width: 768px) 80vw, 320px"
          className="object-cover"
        />
        <span className="demo-badge absolute left-3 top-3">Demo photo</span>
      </div>
      <div className="absolute -bottom-3 -right-2 max-w-[11rem] rounded-2xl border border-[var(--line)] bg-white p-3 shadow-lg sm:-right-5">
        <p className="text-[11px] font-semibold text-[var(--accent)]">
          {page.hero.eyebrow}
        </p>
        <p className="mt-1 text-xs leading-5 text-[var(--ink)]">
          The engine uses the face to set the crop, then reports what it measured.
        </p>
      </div>
    </div>
  );
}

export function UniqueSection({
  page,
  spec,
}: {
  page: LandingPage;
  spec: AuPhotoSpec | null;
}) {
  const data = page.unique;
  const isSplit = splitKinds.has(data.kind);
  const isFlow = flowKinds.has(data.kind);
  const useSoft = data.kind === "background" || page.hero.variant === "camera";

  const heading = (
    <div className="max-w-3xl">
      <p className="eyebrow">{data.eyebrow}</p>
      <h2 className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-[var(--ink)] sm:text-4xl">
        {data.heading}
      </h2>
      <p className="mt-3 text-sm leading-7 text-[var(--muted)]">{data.intro}</p>
    </div>
  );

  if (isSplit) {
    return (
      <section className={`scroll-mt-24 py-16 sm:py-20 ${useSoft ? "bg-[var(--soft)]" : ""}`}>
        <div className="shell">
          {heading}
          <div className="mt-8 grid gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-start">
            <div>
              <div className="grid gap-3 sm:grid-cols-2">
                {data.items.map((item) => (
                  <FeatureItem key={item.title} item={item} compact />
                ))}
              </div>
            </div>
            <div className="space-y-5">
              <Visual page={page} spec={spec} />
              {data.aside ? <Aside data={data.aside} /> : null}
            </div>
          </div>
        </div>
      </section>
    );
  }

  if (isFlow) {
    return (
      <section className={`scroll-mt-24 py-16 sm:py-20 ${useSoft ? "bg-[var(--soft)]" : ""}`}>
        <div className="shell">
          {heading}
          <div className="mt-8 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
            {data.items.map((item, index) => (
              <div key={item.title} className="rounded-[1.35rem] border border-[var(--line)] bg-white/75 p-5">
                <span className="text-xs font-semibold text-[var(--accent)]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-3 text-base font-semibold text-[var(--ink)]">{item.title}</h3>
                <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{item.text}</p>
              </div>
            ))}
          </div>
          {data.aside ? (
            <div className="mt-5 max-w-3xl">
              <Aside data={data.aside} />
            </div>
          ) : null}
        </div>
      </section>
    );
  }

  return (
    <section className={`scroll-mt-24 py-16 sm:py-20 ${useSoft ? "bg-[var(--soft)]" : ""}`}>
      <div className="shell">
        {heading}
        <div className="mt-8 grid gap-3 sm:grid-cols-2">
          {data.items.map((item) => (
            <FeatureItem key={item.title} item={item} />
          ))}
        </div>
        {data.aside ? (
          <div className="mt-5 max-w-3xl">
            <Aside data={data.aside} />
          </div>
        ) : null}
      </div>
    </section>
  );
}
