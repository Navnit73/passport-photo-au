import Image from "next/image";
import { ArrowRight } from "lucide-react";

import type { AuPhotoSpec } from "@/lib/photo-types";
import { sampleAfter, sampleBefore } from "@/lib/photos";
import { resolveSpecText } from "@/lib/spec-format";

/** Before → after example shown under hero copy (home page and tool heroes). */
export function SampleResult({ spec, className = "" }: { spec: AuPhotoSpec | null; className?: string }) {
  return (
    <figure className={`hidden flex-wrap items-center gap-6 sm:flex ${className}`}>
      <div className="relative h-[9.9rem] w-[9.9rem] shrink-0 overflow-hidden rounded-xl">
        <Image src={sampleBefore.src} alt={sampleBefore.alt} fill sizes="158px" className="object-cover" />
      </div>
      <ArrowRight className="h-5 w-5 shrink-0 text-[var(--muted)]" aria-hidden="true" />
      <div className="relative h-[17.6rem] w-[17.6rem] shrink-0">
        <Image
          src={sampleAfter.src}
          alt={sampleAfter.alt}
          fill
          priority
          sizes="282px"
          className="object-contain mix-blend-multiply"
        />
      </div>
      <figcaption className="mb-1 min-w-0 text-sm leading-6 text-[var(--muted)]">
        <span className="block font-medium text-[var(--ink)]">Example result</span>
        <span className="block font-mono text-xs tabular-nums">
          {resolveSpecText("{size}", spec)} · {resolveSpecText("{pixels}", spec)}
        </span>
        <span className="block font-mono text-xs">{resolveSpecText("{background}", spec)} background</span>
      </figcaption>
    </figure>
  );
}
