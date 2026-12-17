import type { AuPhotoSpec } from "@/lib/photo-types";

const FALLBACK: Record<string, string> = {
  size: "Current AU spec",
  pixels: "Live AU pixels",
  background: "Light grey",
  head: "Live target",
  eye: "Live target",
  dpi: "300 DPI",
  format: "JPG",
  maxFile: "Live limit",
  topMargin: "Live target",
  minPixels: "Live minimum",
  maxPixels: "Live maximum",
};

function titleCase(value: string) {
  const normalised = value.replace(/[-_]+/g, " ").trim();
  return normalised.charAt(0).toUpperCase() + normalised.slice(1);
}

/** Replace the small set of spec tokens used in page copy with live API values. */
export function resolveSpecText(input: string, spec: AuPhotoSpec | null): string {
  const tokens = spec
    ? {
        size: `${spec.photo_spec.width_mm} × ${spec.photo_spec.height_mm} mm`,
        pixels: `${spec.digital_requirements.required_resolution_px.width} × ${spec.digital_requirements.required_resolution_px.height} px`,
        background: titleCase(spec.digital_requirements.background_color),
        head: `${spec.face_constraints.head_height_pct.min}–${spec.face_constraints.head_height_pct.max}%`,
        eye: `${spec.face_constraints.eye_position.from_bottom_pct.min}–${spec.face_constraints.eye_position.from_bottom_pct.max}%`,
        dpi: `${spec.photo_spec.print_dpi} DPI`,
        format: spec.digital_requirements.format.map((item) => item.toUpperCase()).join(" / "),
        maxFile: `${spec.digital_requirements.max_file_size_kb} KB`,
        topMargin: `min ${spec.face_constraints.top_margin_pct.min}%`,
        minPixels: `${spec.digital_requirements.min_resolution_px.width} × ${spec.digital_requirements.min_resolution_px.height} px`,
        maxPixels: `${spec.digital_requirements.max_resolution_px.width} × ${spec.digital_requirements.max_resolution_px.height} px`,
      }
    : FALLBACK;

  return input.replace(/\{(\w+)\}/g, (match, key: string) => tokens[key] ?? FALLBACK[key] ?? match);
}
