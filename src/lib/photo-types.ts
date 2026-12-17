/** Shared, browser-safe photo API types. */

export type ResolutionPx = { width: number; height: number };
export type MinMax = { min: number; max: number };
export type MinMaxOptional = { min?: number; max?: number };

export interface AuPhotoSpec {
  schema_version: string;
  country: { name: string; code: string };
  document_type: string;
  photo_spec: {
    width_in: number | null;
    height_in: number | null;
    width_mm: number;
    height_mm: number;
    aspect_ratio: number;
    print_dpi: number;
  };
  digital_requirements: {
    required_resolution_px: ResolutionPx;
    min_resolution_px: ResolutionPx;
    max_resolution_px: ResolutionPx;
    max_file_size_kb: number;
    format: string[];
    background_color: string;
  };
  face_constraints: {
    head_height_pct: MinMax;
    eye_position: { from_bottom_pct: MinMax };
    top_margin_pct: { min: number; recommended?: number };
    chin_to_bottom_pct?: MinMaxOptional;
  };
  pose_rules: {
    head_tilt_allowed: boolean;
    expression: string;
    eyes_open: boolean;
    mouth_closed: boolean;
    both_ears_visible: boolean;
  };
  background_rules: {
    color: string;
    shadows_allowed: boolean;
    texture_allowed: boolean;
  };
  print_layout: {
    paper_size: string;
    photos_per_sheet: number;
    spacing_mm: number;
    cut_guides: boolean;
  };
  auto_crop_config: {
    head_top_multiplier: number;
    eye_line_target_pct: number;
    safe_padding_pct: number;
  };
}

export interface ProcessMetrics {
  head_height_pct: number;
  eye_position_pct: number;
  top_margin_pct: number;
  background_valid: boolean;
  background_corrected?: boolean;
}

export type CountryOption = { code: string; name: string };

export interface ProcessResult {
  status: "success" | string;
  result_id: string;
  image_url: string;
  preview_url?: string | null;
  dimensions: string;
  format: string;
  size_kb: number;
  metrics: ProcessMetrics;
  /** The country spec the result was checked against, added by our process route. */
  spec?: AuPhotoSpec | null;
  error?: string;
  details?: string;
}

export interface ApiErrorPayload {
  status: "error";
  error: string;
  code: string;
  retryAfterSeconds?: number;
}
