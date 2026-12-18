"use client";

import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { LoaderCircle } from "lucide-react";

import { PhotoUploader } from "@/components/tool/PhotoUploader";
import type { PhotoSelection } from "@/components/tool/types";
import type { CountryOption, ProcessResult } from "@/lib/photo-types";

type Phase = "idle" | "processing";
type ToolVariant = "card" | "editorial" | "studio" | "minimal" | "playful" | "print" | "dark";

type Props = {
  countries?: CountryOption[];
  uploaderHeading?: string;
  uploaderSubheading?: string;
  variant?: ToolVariant;
  defaultCountry?: string;
};

type ErrorResponse = {
  error?: string;
  code?: string;
  retryAfterSeconds?: number;
};

export function PhotoProcessor({
  countries = [{ code: "AU", name: "Australia" }],
  uploaderHeading,
  uploaderSubheading,
  variant = "card",
  defaultCountry = "AU",
}: Props) {
  const router = useRouter();
  // Per page, so a reload keeps the user's pick but each country page still opens on its own country.
  const storageKey = `photo-country:${usePathname()}`;
  const [selection, setSelection] = useState<PhotoSelection | null>(null);
  const [phase, setPhase] = useState<Phase>("idle");
  const [error, setError] = useState<string | null>(null);
  const [elapsed, setElapsed] = useState(0);
  // Safe to read on first render: LazyPhotoStudio loads this component with ssr: false.
  const [country, setCountry] = useState(() => {
    try {
      const saved = localStorage.getItem(storageKey);
      if (saved && countries.some((option) => option.code === saved)) return saved;
    } catch {
      // storage blocked (private mode, disabled): fall back to the page default
    }
    return defaultCountry;
  });
  const toolRef = useRef<HTMLDivElement>(null);
  const countryName = countries.find((option) => option.code === country)?.name ?? "Australia";
  const abortRef = useRef<AbortController | null>(null);
  const selectionRef = useRef<PhotoSelection | null>(null);
  const mountedRef = useRef(true);

  function changeCountry(code: string) {
    setCountry(code);
    try {
      localStorage.setItem(storageKey, code);
    } catch {
      // storage blocked: the choice still applies for this visit
    }
  }

  useEffect(() => {
    selectionRef.current = selection;
  }, [selection]);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      abortRef.current?.abort();
      if (selectionRef.current) {
        URL.revokeObjectURL(selectionRef.current.previewUrl);
      }
    };
  }, []);

  useEffect(() => {
    if (phase !== "processing") return;
    const started = Date.now();
    const timer = window.setInterval(() => {
      setElapsed(Math.floor((Date.now() - started) / 1000));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [phase]);

  // Keep the tool in view as it changes height.
  useEffect(() => {
    if (phase === "idle") return;
    const node = toolRef.current;
    if (node && node.getBoundingClientRect().top < 0) {
      node.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [phase]);

  function revokeSelection(current: PhotoSelection | null) {
    if (current) URL.revokeObjectURL(current.previewUrl);
  }

  function handleSelect(next: PhotoSelection) {
    revokeSelection(selection);
    setSelection(next);
    void handleSubmit(next);
  }

  async function handleSubmit(target: PhotoSelection | null = selection) {
    if (!target || phase === "processing") return;
    setError(null);
    setElapsed(0);
    setPhase("processing");

    const controller = new AbortController();
    abortRef.current = controller;
    const timeout = window.setTimeout(() => controller.abort("timeout"), 70_000);

    try {
      const form = new FormData();
      form.append("image", target.file, target.file.name);
      form.append("country_code", country);

      const response = await fetch("/api/photo/process", {
        method: "POST",
        body: form,
        signal: controller.signal,
        cache: "no-store",
      });

      let data: (ProcessResult & ErrorResponse) | null = null;
      try {
        data = (await response.json()) as ProcessResult & ErrorResponse;
      } catch {
        data = null;
      }

      if (!response.ok) {
        if (response.status === 429) {
          throw new Error(
            data?.error ||
              "The photo service is busy right now. Please wait a moment and try again.",
          );
        }
        throw new Error(
          data?.error ||
            "We could not process that photo. Try a clearer, front-facing portrait.",
        );
      }

      if (!data || data.status !== "success" || !data.image_url) {
        throw new Error(
          data?.error || "The photo service returned an unexpected response. Please try again.",
        );
      }

      if (!mountedRef.current) return;
      // Stay in "processing" until the preview page (which reads the saved record) replaces this one.
      router.push(`/preview/${encodeURIComponent(data.result_id)}`);
    } catch (requestError) {
      if (!mountedRef.current) return;
      if (controller.signal.aborted) {
        if (controller.signal.reason === "timeout") {
          setError(
            "The photo service took too long. Please try again with a smaller or sharper photo.",
          );
        }
        setPhase("idle");
        return;
      }
      setError(
        requestError instanceof Error
          ? requestError.message
          : "We could not process that photo. Please try again.",
      );
      setPhase("idle");
    } finally {
      window.clearTimeout(timeout);
      if (abortRef.current === controller) abortRef.current = null;
    }
  }

  return (
    <div
      ref={toolRef}
      className={`photo-tool photo-tool--${variant}`}
      id="photo-tool"
      aria-busy={phase === "processing"}
    >
      <div className={variant === "dark" ? "rounded-2xl bg-white p-4 sm:p-6" : ""}>
        {phase === "processing" && selection ? (
          <div aria-live="polite" className="flex flex-col items-center py-8 text-center">
            <div className="relative h-48 w-36 overflow-hidden rounded-xl bg-[var(--soft)]">
              <Image
                src={selection.previewUrl}
                alt="Your photo being processed"
                fill
                unoptimized
                sizes="144px"
                className="object-cover opacity-80"
              />
            </div>
            <h2 className="mt-6 flex items-center gap-2 text-xl font-semibold tracking-tight text-[var(--ink)] sm:text-2xl">
              <LoaderCircle className="h-5 w-5 animate-spin text-[var(--accent)]" aria-hidden="true" />
              Making your {countryName} photo
            </h2>
            <p className="mt-2 max-w-md text-sm leading-6 text-[var(--muted)]">
              Checking the face, background and crop. This usually takes 8–20 seconds, so keep
              this tab open.
            </p>
            <div
              role="progressbar"
              aria-label="Photo processing in progress"
              aria-valuetext={`${elapsed} seconds elapsed`}
              className="mt-6 h-1.5 w-full max-w-sm overflow-hidden rounded-full bg-[var(--soft)]"
            >
              <div className="h-full w-1/2 animate-[loading-bar_1.4s_ease-in-out_infinite] rounded-full bg-[var(--accent)]" />
            </div>
            <p className="mt-3 font-mono text-xs text-[var(--muted)] tabular-nums">{elapsed}s</p>
          </div>
        ) : (
          <>
            <PhotoUploader
              selection={selection}
              onSelect={handleSelect}
              onSubmit={() => void handleSubmit()}
              error={error}
              countries={countries}
              country={country}
              onCountryChange={changeCountry}
              heading={uploaderHeading}
              subheading={uploaderSubheading}
            />
            <p className="mt-3 text-xs leading-5 text-[var(--muted)]">
              Your photo is sent to the photo engine as soon as you choose it. No account, no
              watermark.
            </p>
          </>
        )}
      </div>
    </div>
  );
}
