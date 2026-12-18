"use client";

import Image from "next/image";
import { useId, useRef, useState } from "react";
import { AlertCircle, Camera, ImagePlus, LoaderCircle, RefreshCw, UploadCloud } from "lucide-react";

import { CountryCombobox } from "@/components/tool/CountryCombobox";
import type { PhotoSelection } from "@/components/tool/types";
import type { CountryOption } from "@/lib/photo-types";

const MAX_BYTES = 10 * 1024 * 1024;
const MIN_SIDE = 200;
const MAX_SIDE = 12_000;
const ACCEPT = "image/jpeg,image/png,image/heic,image/heif,.jpg,.jpeg,.png,.heic,.heif";

type Props = {
  selection: PhotoSelection | null;
  onSelect: (selection: PhotoSelection) => void;
  onSubmit: () => void;
  error?: string | null;
  countries: CountryOption[];
  country: string;
  onCountryChange: (code: string) => void;
  heading?: string;
  subheading?: string;
};

function extensionOf(name: string) {
  return name.split(".").pop()?.toLowerCase() ?? "";
}

function isHeicFile(file: File) {
  const ext = extensionOf(file.name);
  return (
    file.type === "image/heic" ||
    file.type === "image/heif" ||
    ext === "heic" ||
    ext === "heif"
  );
}

function isAcceptedFile(file: File) {
  const ext = extensionOf(file.name);
  if (["jpg", "jpeg", "png", "heic", "heif"].includes(ext)) return true;
  return ["image/jpeg", "image/png", "image/heic", "image/heif"].includes(file.type);
}

function formatBytes(bytes: number) {
  if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  return `${Math.max(1, Math.round(bytes / 1024))} KB`;
}

function imageDimensions(url: string): Promise<{ width: number; height: number }> {
  return new Promise((resolve, reject) => {
    const image = new window.Image();
    image.onload = () => resolve({ width: image.naturalWidth, height: image.naturalHeight });
    image.onerror = () => reject(new Error("decode failed"));
    image.src = url;
  });
}

const TOP_COUNTRIES = [
  { code: "US", label: "US" },
  { code: "IN", label: "India" },
  { code: "AU", label: "Australia" },
  { code: "GB", label: "UK" },
  { code: "DE", label: "Germany" },
  { code: "CA", label: "Canada" },
  { code: "FR", label: "France" },
];

export function PhotoUploader({
  selection,
  onSelect,
  onSubmit,
  error,
  countries,
  country,
  onCountryChange,
  heading = "Upload your photo",
  subheading = "A clear, front-facing portrait against a plain wall works best",
}: Props) {
  const inputId = useId();
  const fileInput = useRef<HTMLInputElement>(null);
  const cameraInput = useRef<HTMLInputElement>(null);
  const [dragActive, setDragActive] = useState(false);
  const [preparing, setPreparing] = useState(false);
  const [localError, setLocalError] = useState<string | null>(null);

  const shownError = localError || error;

  function resetInputs() {
    if (fileInput.current) fileInput.current.value = "";
    if (cameraInput.current) cameraInput.current.value = "";
  }

  async function handleFile(rawFile: File | undefined) {
    if (!rawFile) return;
    setLocalError(null);

    if (!isAcceptedFile(rawFile)) {
      setLocalError("Choose a JPG, PNG or HEIC photo. Other file types are not supported.");
      resetInputs();
      return;
    }
    if (rawFile.size > MAX_BYTES) {
      setLocalError(
        `That photo is ${formatBytes(rawFile.size)}. The upload limit is 10 MB. Choose a smaller image.`,
      );
      resetInputs();
      return;
    }
    if (rawFile.size === 0) {
      setLocalError("That file is empty. Choose another photo.");
      resetInputs();
      return;
    }

    setPreparing(true);
    let previewUrl: string | null = null;
    try {
      let preparedFile = rawFile;
      const heic = isHeicFile(rawFile);

      if (heic) {
        try {
          const { default: heic2any } = await import("heic2any");
          const converted = await heic2any({
            blob: rawFile,
            toType: "image/jpeg",
            quality: 0.92,
          });
          const convertedBlob = Array.isArray(converted) ? converted[0] : converted;
          const newName = `${rawFile.name.replace(/\.[^.]+$/, "") || "photo"}.jpg`;
          preparedFile = new File([convertedBlob], newName, { type: "image/jpeg" });
        } catch {
          setLocalError(
            "This browser could not read that HEIC file. In Photos, export it as JPG or take a new photo, then try again.",
          );
          return;
        }
      }

      previewUrl = URL.createObjectURL(preparedFile);

      let dimensions: { width: number; height: number };
      try {
        dimensions = await imageDimensions(previewUrl);
      } catch {
        URL.revokeObjectURL(previewUrl);
        setLocalError(
          "We could not preview that image. Try exporting it as a JPG or PNG and uploading it again.",
        );
        return;
      }

      if (dimensions.width < MIN_SIDE || dimensions.height < MIN_SIDE) {
        URL.revokeObjectURL(previewUrl);
        setLocalError(
          `That photo is too small (${dimensions.width} × ${dimensions.height} px). Use an image at least ${MIN_SIDE} × ${MIN_SIDE} px.`,
        );
        resetInputs();
        return;
      }
      if (dimensions.width > MAX_SIDE || dimensions.height > MAX_SIDE) {
        URL.revokeObjectURL(previewUrl);
        setLocalError(
          `That photo is very large (${dimensions.width} × ${dimensions.height} px). Resize it to under ${MAX_SIDE} px on each side.`,
        );
        resetInputs();
        return;
      }

      onSelect({
        file: preparedFile,
        previewUrl,
        originalName: rawFile.name,
        width: dimensions.width,
        height: dimensions.height,
        convertedFromHeic: heic,
      });
    } finally {
      setPreparing(false);
      resetInputs();
    }
  }

  function handleDrop(event: React.DragEvent<HTMLLabelElement>) {
    event.preventDefault();
    setDragActive(false);
    if (preparing) return;
    void handleFile(event.dataTransfer.files?.[0]);
  }

  return (
    <div className="w-full">
      <h2 className="text-xl font-semibold tracking-tight text-[var(--ink)] sm:text-2xl">
        {heading}
      </h2>
      <p className="mt-1 max-w-xl text-sm leading-6 text-[var(--muted)]">{subheading}</p>

      {countries.length > 1 ? (
        <div className="mt-6">
          <label htmlFor="photo-country" className="block text-sm font-medium text-[var(--ink)]">
            Country
          </label>
          <div className="mt-2.5 flex flex-wrap gap-2" role="group" aria-label="Popular countries">
            {TOP_COUNTRIES.filter((top) => countries.some((c) => c.code === top.code)).map((top) => {
              const selected = top.code === country;
              return (
                <button
                  key={top.code}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => onCountryChange(top.code)}
                  className={`h-8 rounded-full px-3.5 text-sm font-medium transition-colors focus-visible:outline-offset-2! focus-visible:outline-[#4C1D95]! ${
                    selected
                      ? "bg-[#4C1D95] text-white"
                      : "bg-white text-[var(--ink)] ring-1 ring-[#4C1D95]/15 hover:bg-[#4C1D95]/[0.07] hover:text-[#4C1D95]"
                  }`}
                >
                  {top.label}
                </button>
              );
            })}
          </div>
          <CountryCombobox
            id="photo-country"
            countries={countries}
            value={country}
            onChange={onCountryChange}
          />
        </div>
      ) : null}

      <input
        ref={fileInput}
        id={inputId}
        type="file"
        accept={ACCEPT}
        className="sr-only"
        disabled={preparing}
        onChange={(event) => void handleFile(event.target.files?.[0])}
      />
      <input
        ref={cameraInput}
        type="file"
        accept="image/*"
        capture="user"
        className="sr-only"
        tabIndex={-1}
        aria-hidden="true"
        onChange={(event) => void handleFile(event.target.files?.[0])}
      />

      {!selection ? (
        <label
          htmlFor={inputId}
          onDragEnter={(event) => {
            event.preventDefault();
            setDragActive(true);
          }}
          onDragOver={(event) => event.preventDefault()}
          onDragLeave={(event) => {
            event.preventDefault();
            setDragActive(false);
          }}
          onDrop={handleDrop}
          data-active={dragActive || undefined}
          className={`dropzone mt-6 flex min-h-[220px] cursor-pointer flex-col items-center justify-center rounded-2xl border-2 border-dashed px-4 py-8 text-center transition-colors sm:min-h-[260px] ${
            dragActive
              ? "border-[var(--accent)] bg-[var(--soft)]"
              : "border-[var(--line)] bg-[color-mix(in_oklab,var(--paper)_40%,white)] hover:border-[var(--accent)]"
          }`}
        >
          {preparing ? (
            <LoaderCircle className="h-6 w-6 animate-spin text-[var(--accent)]" aria-hidden="true" />
          ) : (
            <UploadCloud className="h-6 w-6 text-[var(--muted)]" aria-hidden="true" />
          )}
          <span className="mt-3 text-base font-semibold text-[var(--ink)]">
            {preparing ? "Preparing your photo…" : "Choose or drop a photo"}
          </span>
          <span className="mt-1 text-sm text-[var(--muted)]">JPG, PNG or HEIC, up to 10 MB</span>
          <span className="mt-5 flex w-full flex-col gap-2 sm:w-auto sm:flex-row">
            <span className="btn-primary pointer-events-none">
              <ImagePlus className="h-4 w-4" aria-hidden="true" />
              Choose photo
            </span>
            <button
              type="button"
              onClick={(event) => {
                event.preventDefault();
                cameraInput.current?.click();
              }}
              disabled={preparing}
              className="btn-secondary md:hidden"
            >
              <Camera className="h-4 w-4" aria-hidden="true" />
              Take a selfie
            </button>
          </span>
        </label>
      ) : (
        <div className="mt-4 flex items-center gap-4 rounded-2xl bg-[var(--paper)] p-3 sm:p-4">
          <div className="relative h-24 w-[4.5rem] shrink-0 overflow-hidden rounded-[10px] bg-[var(--soft)]">
            <Image
              src={selection.previewUrl}
              alt="The photo you selected"
              fill
              unoptimized
              sizes="72px"
              className="object-cover"
            />
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium text-[var(--ink)]">{selection.originalName}</p>
            <p className="mt-0.5 font-mono text-xs text-[var(--muted)] tabular-nums">
              {selection.width} × {selection.height} px · {formatBytes(selection.file.size)}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <button type="button" onClick={onSubmit} className="btn-primary">
                <RefreshCw className="h-4 w-4" aria-hidden="true" />
                Try again
              </button>
              <label htmlFor={inputId} className="btn-secondary cursor-pointer">
                <ImagePlus className="h-4 w-4" aria-hidden="true" />
                Choose another
              </label>
            </div>
          </div>
        </div>
      )}

      {shownError ? (
        <div
          role="alert"
          className="mt-3 flex items-start gap-2 rounded-xl border border-red-200 bg-red-50 px-3 py-3 text-sm leading-6 text-red-900"
        >
          <AlertCircle className="mt-1 h-4 w-4 shrink-0" aria-hidden="true" />
          <p>{shownError}</p>
        </div>
      ) : null}
    </div>
  );
}
