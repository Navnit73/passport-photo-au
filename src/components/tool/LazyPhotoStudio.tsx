"use client";

import dynamic from "next/dynamic";
import { LoaderCircle } from "lucide-react";

import type { AuPhotoSpec, CountryOption } from "@/lib/photo-types";
import type { ToolVariant } from "@/content/types";

const PhotoProcessor = dynamic(
  () => import("@/components/tool/PhotoProcessor").then((mod) => mod.PhotoProcessor),
  {
    ssr: false,
    loading: () => <ToolSkeleton />,
  },
);

function ToolSkeleton({ variant = "card" }: { variant?: ToolVariant }) {
  return (
    <div id="photo-tool" className={`photo-tool photo-tool--${variant}`} aria-busy="true">
      <div className="flex min-h-[360px] flex-col items-center justify-center px-4 text-center">
        <LoaderCircle className="h-6 w-6 animate-spin text-[var(--accent)]" aria-hidden="true" />
        <p className="mt-3 text-sm font-medium text-[var(--ink)]">Loading the photo tool</p>
      </div>
    </div>
  );
}

type Props = {
  spec: AuPhotoSpec | null;
  countries?: CountryOption[];
  uploaderHeading?: string;
  uploaderSubheading?: string;
  variant?: ToolVariant;
};

export function LazyPhotoStudio(props: Props) {
  return (
    <>
      <PhotoProcessor {...props} />
      <noscript>
        <p className="mt-4 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-950">
          The photo tool needs JavaScript. Enable it in your browser to upload a photo.
        </p>
      </noscript>
    </>
  );
}
