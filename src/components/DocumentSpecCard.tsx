import {
  AlertTriangle,
  ArrowUpRight,
  FileImage,
  Frame,
  Printer,
  Ruler,
  ScanFace,
} from "lucide-react";

import type { AuPhotoSpec } from "@/lib/photo-types";

type Variant = "card" | "table" | "strip";

function formatBackground(value: string) {
  const text = value.replace(/[-_]+/g, " ");
  return text.charAt(0).toUpperCase() + text.slice(1);
}

function specRows(spec: AuPhotoSpec) {
  const req = spec.digital_requirements.required_resolution_px;
  const head = spec.face_constraints.head_height_pct;
  const eye = spec.face_constraints.eye_position.from_bottom_pct;
  const top = spec.face_constraints.top_margin_pct;

  return [
    {
      icon: Ruler,
      label: "Print size",
      value: `${spec.photo_spec.width_mm} × ${spec.photo_spec.height_mm} mm`,
      detail: `Aspect ratio ${spec.photo_spec.aspect_ratio}`,
    },
    {
      icon: Frame,
      label: "Digital size",
      value: `${req.width} × ${req.height} px`,
      detail: `${spec.digital_requirements.min_resolution_px.width} × ${spec.digital_requirements.min_resolution_px.height} min`,
    },
    {
      icon: ScanFace,
      label: "Head height",
      value: `${head.min}–${head.max}%`,
      detail: "Of the photo height, chin to crown",
    },
    {
      icon: ScanFace,
      label: "Eye line",
      value: `${eye.min}–${eye.max}%`,
      detail: "Measured from the bottom edge",
    },
    {
      icon: FileImage,
      label: "Format / size",
      value: `${spec.digital_requirements.format.map((item) => item.toUpperCase()).join(" / ")}`,
      detail: `Max ${spec.digital_requirements.max_file_size_kb} KB · ${spec.photo_spec.print_dpi} DPI`,
    },
    {
      icon: Printer,
      label: "Background",
      value: formatBackground(spec.digital_requirements.background_color),
      detail: `Top margin min ${top.min}%`,
    },
  ];
}

function SpecNote() {
  return (
    <p className="mt-5 flex items-start gap-2 text-xs leading-5 text-[var(--muted)]">
      <ArrowUpRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--accent)]" aria-hidden="true" />
      Source: Countries API. These live values are what the photo engine uses. The issuing
      authority may have additional requirements — check the official instructions.
    </p>
  );
}

function Unavailable() {
  return (
    <div
      role="status"
      className="flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm leading-6 text-amber-950"
    >
      <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
      <div>
        <p className="font-bold">The live Australian spec is temporarily unavailable.</p>
        <p className="mt-1">
          We do not substitute hard-coded measurements. Reload this page in a moment to try the
          Countries API again. The photo tool will still accept a valid image if the spec
          returns before you process it.
        </p>
      </div>
    </div>
  );
}

export function DocumentSpecCard({
  spec,
  variant = "card",
}: {
  spec: AuPhotoSpec | null;
  variant?: Variant;
}) {
  if (!spec) return <Unavailable />;

  const rows = specRows(spec);
  const background = formatBackground(spec.digital_requirements.background_color);

  if (variant === "strip") {
    return (
      <div>
        <div className="grid gap-px overflow-hidden rounded-2xl border border-[var(--line)] bg-[var(--line)] sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
          {rows.map((row) => (
            <div key={row.label} className="bg-white/80 p-4">
              <div className="flex items-center gap-2 text-[11px] font-semibold text-[var(--accent)]">
                <row.icon className="h-3.5 w-3.5" aria-hidden="true" />
                {row.label}
              </div>
              <p className="mt-2 text-lg font-bold tracking-tight text-[var(--ink)]">{row.value}</p>
              <p className="mt-1 text-[11px] leading-4 text-[var(--muted)]">{row.detail}</p>
            </div>
          ))}
        </div>
        <SpecNote />
      </div>
    );
  }

  if (variant === "table") {
    return (
      <div className="overflow-hidden rounded-[1.5rem] border border-[var(--line)] bg-white/80">
        <dl className="grid sm:grid-cols-2">
          {rows.map((row) => (
            <div
              key={row.label}
              className="flex items-start justify-between gap-4 border-b border-[var(--line)] p-4 last:border-b-0 sm:odd:border-r sm:[&:nth-last-child(-n+2)]:border-b-0"
            >
              <div>
                <dt className="flex items-center gap-2 text-xs font-bold text-[var(--accent)]">
                  <row.icon className="h-3.5 w-3.5" aria-hidden="true" />
                  {row.label}
                </dt>
                <dd className="mt-2 text-base font-bold text-[var(--ink)]">{row.value}</dd>
                <dd className="mt-0.5 text-xs text-[var(--muted)]">{row.detail}</dd>
              </div>
            </div>
          ))}
        </dl>
        <div className="border-t border-[var(--line)] bg-[var(--soft)] px-4 py-3 text-xs text-[var(--muted)]">
          Print layout on file: {spec.print_layout.photos_per_sheet} photos per{" "}
          {spec.print_layout.paper_size} sheet, {spec.print_layout.spacing_mm} mm spacing.
        </div>
        <div className="px-4 pb-4">
          <SpecNote />
        </div>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-[1.75rem] border border-[var(--line)] bg-white/85">
      <div className="flex flex-col gap-3 border-b border-[var(--line)] bg-[var(--soft)] px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-2 text-xs font-semibold text-[var(--accent)]">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white text-[var(--accent)]">
            <ScanFace className="h-4 w-4" aria-hidden="true" />
          </span>
          Australian photo configuration
        </div>
        <span className="inline-flex items-center rounded-full border border-[var(--line)] bg-white/70 px-3 py-1 text-[11px] font-semibold text-[var(--muted)]">
          Live from Countries API
        </span>
      </div>
      <div className="grid gap-4 p-5 sm:grid-cols-2 lg:grid-cols-3">
        {rows.map((row) => (
          <div key={row.label} className="rounded-2xl border border-[var(--line)] bg-[var(--paper)] p-4">
            <div className="flex items-center gap-2 text-[11px] font-semibold text-[var(--accent)]">
              <row.icon className="h-3.5 w-3.5" aria-hidden="true" />
              {row.label}
            </div>
            <p className="mt-2 text-2xl font-semibold tracking-tight text-[var(--ink)]">{row.value}</p>
            <p className="mt-1 text-xs leading-5 text-[var(--muted)]">{row.detail}</p>
          </div>
        ))}
      </div>
      <div className="flex flex-wrap gap-x-5 gap-y-2 border-t border-[var(--line)] px-5 py-3 text-xs text-[var(--muted)]">
        <span>Max resolution: {spec.digital_requirements.max_resolution_px.width} × {spec.digital_requirements.max_resolution_px.height} px</span>
        <span>Background: {background}</span>
        <span>Print layout: {spec.print_layout.photos_per_sheet} per {spec.print_layout.paper_size}</span>
      </div>
      <div className="px-5 pb-4">
        <SpecNote />
      </div>
    </div>
  );
}
