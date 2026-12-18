import Image from "next/image";
import { ArrowRight } from "lucide-react";

import type { AuPhotoSpec } from "@/lib/photo-types";
import { sampleAfter, sampleBefore } from "@/lib/photos";
import { resolveSpecText } from "@/lib/spec-format";

/** Before → after example shown under hero copy (home page and tool heroes). */
export function SampleResult({ spec, className = "" }: { spec: AuPhotoSpec | null; className?: string }) {
  return (
    <figure className={`flex flex-wrap items-center gap-3 sm:gap-6 ${className}`}>
      <div className="relative h-[6.5rem] w-[6.5rem] shrink-0 overflow-hidden rounded-xl sm:h-[9.9rem] sm:w-[9.9rem]">
        <Image
          src={sampleBefore.src}
          alt={sampleBefore.alt}
          fill
          sizes="(min-width: 640px) 158px, 104px"
          className="object-cover"
        />
      </div>
      <ArrowRight className="h-5 w-5 shrink-0 text-[var(--muted)]" aria-hidden="true" />
      <div className="relative h-[11rem] w-[11rem] shrink-0 sm:h-[17.6rem] sm:w-[17.6rem]">
        <Image
          src={sampleAfter.src}
          alt={sampleAfter.alt}
          fill
          priority
          sizes="(min-width: 640px) 282px, 176px"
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
