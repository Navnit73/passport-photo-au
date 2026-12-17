import Image from "next/image";
import { ArrowRight, CheckCircle2, ScanFace, Sparkles } from "lucide-react";

import { TrustBadges } from "@/components/TrustBadges";
import type { Chip, LandingPage } from "@/content/types";
import { demoPhotos, type PhotoKey } from "@/lib/photos";
import type { AuPhotoSpec } from "@/lib/photo-types";
import { resolveSpecText } from "@/lib/spec-format";

function Photo({
  name,
  priority = false,
  sizes = "(max-width: 768px) 88vw, 38vw",
  className = "",
  alt,
}: {
  name: PhotoKey;
  priority?: boolean;
  sizes?: string;
  className?: string;
  alt?: string;
}) {
  const photo = demoPhotos[name];
  return (
    <Image
      src={photo.src}
      alt={alt ?? photo.alt}
      fill
      priority={priority}
      sizes={sizes}
      className={`object-cover ${className}`}
    />
  );
}

function DemoTag({ label = "Demo photo" }: { label?: string }) {
  return <span className="demo-badge absolute left-3 top-3">{label}</span>;
}

function SpecChips({
  chips,
  tone = "light",
  spec,
  className = "",
}: {
  chips: Chip[];
  tone?: "light" | "dark";
  spec: AuPhotoSpec | null;
  className?: string;
}) {
  return (
    <dl className={`hidden gap-2 sm:grid sm:grid-cols-3 ${className}`}>
      {chips.map((chip) => (
        <div
          key={chip.label}
          className={`rounded-2xl px-3.5 py-3 ${
            tone === "dark"
              ? "border border-white/15 bg-white/5"
              : "border border-[var(--line)] bg-white/65"
          }`}
        >
          <dt
            className={`text-[11px] font-semibold ${
              tone === "dark" ? "text-white/55" : "text-[var(--muted)]"
            }`}
          >
            {chip.label}
          </dt>
          <dd
            className={`mt-1 text-sm font-bold leading-5 ${
              tone === "dark" ? "text-white" : "text-[var(--ink)]"
            }`}
          >
            {resolveSpecText(chip.value, spec)}
          </dd>
        </div>
      ))}
    </dl>
  );
}

function Actions({
  page,
  tone = "light",
  align = "start",
  className = "",
}: {
  page: LandingPage;
  tone?: "light" | "dark";
  align?: "start" | "center";
  className?: string;
}) {
  return (
    <div
      className={`flex flex-col gap-3 sm:flex-row sm:flex-wrap ${
        align === "center" ? "sm:justify-center" : ""
      } ${className}`}
    >
      <a href="#photo-tool" className={tone === "dark" ? "btn-light" : "btn-primary"}>
        {page.hero.ctaLabel}
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </a>
      <a
        href="#specs"
        className={
          tone === "dark"
            ? "inline-flex min-h-[2.8rem] items-center justify-center rounded-full border border-white/25 bg-white/5 px-5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
            : "btn-secondary"
        }
      >
        See the live spec
      </a>
    </div>
  );
}

function SmallNote({ tone = "light" }: { tone?: "light" | "dark" }) {
  return (
    <p
      className={`mt-5 flex items-start gap-2 text-xs leading-5 ${
        tone === "dark" ? "text-white/55" : "text-[var(--muted)]"
      }`}
    >
      <CheckCircle2
        className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
          tone === "dark" ? "text-[var(--accent-2)]" : "text-[var(--accent)]"
        }`}
        aria-hidden="true"
      />
      Nothing is uploaded until you choose a photo. No account required.
    </p>
  );
}

function splitLastWord(text: string) {
  const index = text.lastIndexOf(" ");
  if (index === -1) return { first: "", last: text };
  return { first: text.slice(0, index), last: text.slice(index + 1) };
}

function SplitHero({ page, spec }: HeroProps) {
  const hero = page.hero;
  const hasSecond = Boolean(hero.photoSecondary);

  return (
    <section aria-labelledby="page-title" className="relative overflow-hidden">
      <div className="shell relative grid gap-10 py-14 sm:py-20 lg:grid-cols-[1.06fr_0.94fr] lg:items-center lg:gap-14">
        <div>
          <p className="eyebrow">{hero.eyebrow}</p>
          <h1
            id="page-title"
            className="mt-5 max-w-3xl text-[clamp(2.65rem,6.2vw,5.25rem)] font-semibold leading-[0.94] tracking-[-0.03em] text-[var(--ink)]"
          >
            {hero.h1}
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-[var(--muted)] sm:text-lg">
            {hero.subheading}
          </p>
          <Actions page={page} className="mt-7" />
          <TrustBadges className="mt-6" />
          <SpecChips chips={hero.chips} spec={spec} className="mt-8 max-w-xl" />
        </div>

        <div className="relative mx-auto w-full max-w-[27rem] lg:max-w-none">
          <div
            aria-hidden="true"
            className="absolute -inset-5 rounded-[2.75rem] border border-[var(--accent)]/25"
          />
          <div className="relative aspect-[4/5] overflow-hidden rounded-[2.25rem] border border-[var(--line)] bg-[var(--soft)] shadow-[0_36px_90px_-46px_rgba(0,0,0,0.45)]">
            <Photo name={hero.photo} priority sizes="(max-width: 768px) 88vw, 40vw" />
            <DemoTag label={hasSecond ? "Original" : "Demo photo"} />
            {hasSecond ? (
              <>
                <div className="absolute bottom-4 left-4 aspect-[4/5] w-28 overflow-hidden rounded-2xl border-4 border-white shadow-xl sm:w-32">
                  <Photo name={hero.photoSecondary!} sizes="130px" alt="Demo image showing the processed or alternate result" />
                  <span className="absolute inset-x-0 bottom-0 bg-[var(--accent)] px-2 py-1 text-center text-[11px] font-bold text-[var(--on-accent)]">
                    Engine view
                  </span>
                </div>
              </>
            ) : (
              <div className="absolute right-4 top-4 max-w-[10rem] rounded-2xl border border-white/60 bg-white/85 p-3 text-[11px] leading-4 text-[var(--ink)] shadow-lg backdrop-blur">
                <ScanFace className="mb-1 h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                <span className="font-bold">Face-based crop</span>
                <br />
                The engine measures before export.
              </div>
            )}
          </div>
          {!hasSecond ? (
            <div className="absolute -bottom-5 -left-4 hidden rounded-2xl border border-[var(--line)] bg-white p-3.5 shadow-xl sm:block">
              <p className="text-[11px] font-semibold text-[var(--muted)]">
                AU output
              </p>
              <p className="mt-1 text-lg font-semibold tracking-tight text-[var(--ink)]">
                {resolveSpecText("{pixels}", spec)}
              </p>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}

function EditorialHero({ page, spec }: HeroProps) {
  const hero = page.hero;
  const { first, last } = splitLastWord(hero.h1);

  return (
    <section aria-labelledby="page-title" className="relative overflow-hidden">
      <div className="shell relative py-14 sm:py-20 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="eyebrow">{hero.eyebrow}</p>
            <h1
              id="page-title"
              className="mt-5 font-display text-[clamp(3.1rem,7.4vw,6.8rem)] leading-[0.88] tracking-[-0.035em] text-[var(--ink)]"
            >
              {first}{" "}
              <span className=" text-[var(--accent)]">{last}</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-8 text-[var(--muted)] sm:text-lg">
              {hero.subheading}
            </p>
            <Actions page={page} className="mt-7" />
            <SmallNote />
          </div>
          <div className="relative lg:col-span-5">
            <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-[2.5rem] border border-[var(--line)] bg-[var(--soft)] shadow-[0_38px_90px_-50px_rgba(0,0,0,0.55)]">
              <Photo name={hero.photo} priority sizes="(max-width: 768px) 84vw, 36vw" />
              <DemoTag />
              {hero.photoSecondary ? (
                <div className="absolute -bottom-2 -left-8 aspect-[4/5] w-28 overflow-hidden rounded-2xl border-4 border-white shadow-xl sm:w-36">
                  <Photo name={hero.photoSecondary} sizes="140px" />
                </div>
              ) : null}
            </div>
            <div className="tape absolute -bottom-4 left-1/2 hidden -translate-x-1/2 px-4 py-1.5 text-[11px] font-semibold text-[#3B2A05] sm:block">
              {page.hero.stamp ? `${page.hero.stamp} · photo file` : "Live AU photo spec"}
            </div>
          </div>
        </div>
        <div className="mt-12 flex flex-col gap-5 border-t border-[var(--line)] pt-6 sm:flex-row sm:items-center sm:justify-between">
          <SpecChips chips={hero.chips} spec={spec} className="w-full max-w-2xl" />
          <TrustBadges />
        </div>
      </div>
    </section>
  );
}

function TicketHero({ page, spec }: HeroProps) {
  const hero = page.hero;
  return (
    <section aria-labelledby="page-title" className="relative overflow-hidden">
      <div className="shell relative py-14 sm:py-20">
        <div className="ticket-card relative mx-auto max-w-5xl rounded-[2.4rem] border-2 border-[var(--ink)] bg-white p-4 shadow-[0_35px_80px_-45px_rgba(0,0,0,0.45)] sm:p-7">
          <div className="flex items-center justify-between gap-4 border-b-2 border-dashed border-[var(--ink)]/25 pb-4 text-[11px] font-semibold text-[var(--muted)]">
            <span>Australian photo ticket</span>
            <span className="text-[var(--accent)]">{hero.stamp ?? "AU"}</span>
          </div>
          <div className="grid gap-8 px-1 py-6 lg:grid-cols-[0.83fr_1.17fr] lg:items-center lg:gap-10">
            <div className="relative mx-auto aspect-[4/5] w-full max-w-xs overflow-hidden rounded-[1.7rem] border border-[var(--line)] bg-[var(--soft)] lg:max-w-none">
              <Photo name={hero.photo} priority sizes="(max-width: 1024px) 60vw, 30vw" />
              <DemoTag />
              {hero.photoSecondary ? (
                <div className="absolute bottom-3 right-3 aspect-[4/5] w-20 overflow-hidden rounded-xl border-2 border-white shadow-lg">
                  <Photo name={hero.photoSecondary} sizes="90px" />
                </div>
              ) : null}
            </div>
            <div>
              <p className="eyebrow">{hero.eyebrow}</p>
              <h1
                id="page-title"
                className="mt-4 text-[clamp(2.3rem,5vw,4.25rem)] font-semibold leading-[0.95] tracking-[-0.03em] text-[var(--ink)]"
              >
                {hero.h1}
              </h1>
              <p className="mt-5 max-w-xl text-base leading-7 text-[var(--muted)]">
                {hero.subheading}
              </p>
              <Actions page={page} className="mt-7" />
              <SmallNote />
            </div>
          </div>
          <div className="flex flex-col gap-4 border-t-2 border-dashed border-[var(--ink)]/25 pt-5 sm:flex-row sm:items-end sm:justify-between">
            <SpecChips chips={hero.chips} spec={spec} className="w-full max-w-2xl" />
            <TrustBadges />
          </div>
        </div>
      </div>
    </section>
  );
}

function PassportHero({ page, spec }: HeroProps) {
  const hero = page.hero;
  return (
    <section aria-labelledby="page-title" className="relative overflow-hidden">
      <div className="shell relative grid gap-12 py-14 sm:py-20 lg:grid-cols-[0.82fr_1.18fr] lg:items-center">
        <div className="relative mx-auto w-full max-w-sm">
          <div
            aria-hidden="true"
            className="absolute -inset-4 rounded-r-[2.4rem] rounded-l-[1.2rem] border border-[var(--ink)]/15 bg-white/35"
          />
          <div className="passport-cover relative aspect-[0.78] overflow-hidden rounded-l-[1.2rem] rounded-r-[2.4rem] border border-white/15 p-6 text-[#F1E7D2] sm:p-7">
            <div className="flex items-center justify-between text-[11px] font-bold text-[#F1E7D2]/65">
              <span>Australia</span>
              <span className="mx-3 h-px flex-1 bg-white/20" aria-hidden="true" />
              <span>{hero.stamp ?? "AU"}</span>
            </div>
            <div className="mx-auto mt-7 w-[72%] rounded-md border border-white/20 bg-white/5 p-1.5 shadow-inner">
              <div className="relative aspect-[35/45] overflow-hidden rounded-sm bg-[var(--soft)]">
                <Photo name={hero.photo} priority sizes="(max-width: 1024px) 40vw, 220px" />
              </div>
            </div>
            <div className="mt-5 text-center">
              <p className="font-display text-4xl leading-none text-[var(--accent-2)] sm:text-5xl">Photo reference</p>
              <p className="mt-3 font-mono text-[11px] text-[#F1E7D2]/55">
                {hero.stamp ? `${hero.stamp} · Australian photo file` : "Australian photo file"}
              </p>
            </div>
            <div className="pointer-events-none absolute inset-3 rounded-l-[0.9rem] rounded-r-[2rem] border border-white/10" aria-hidden="true" />
          </div>
          <span className="demo-badge absolute left-6 top-16">Demo photo</span>
          <div className="absolute -bottom-5 -right-5 rounded-2xl border border-[var(--line)] bg-white px-4 py-3 shadow-xl">
            <p className="text-[11px] font-semibold text-[var(--muted)]">
              Engine output
            </p>
            <p className="mt-0.5 text-sm font-semibold text-[var(--ink)]">
              {resolveSpecText("{pixels}", spec)}
            </p>
          </div>
        </div>

        <div>
          <p className="eyebrow">{hero.eyebrow}</p>
          <h1
            id="page-title"
            className="mt-4 max-w-2xl text-[clamp(2.4rem,5.1vw,4.6rem)] font-semibold leading-[0.94] tracking-[-0.03em] text-[var(--ink)]"
          >
            {hero.h1}
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-[var(--muted)] sm:text-lg">
            {hero.subheading}
          </p>
          <Actions page={page} className="mt-7" />
          <TrustBadges className="mt-6" />
          <SpecChips chips={hero.chips} spec={spec} className="mt-8 max-w-xl" />
        </div>
      </div>
    </section>
  );
}

function CameraHero({ page, spec }: HeroProps) {
  const hero = page.hero;
  return (
    <section aria-labelledby="page-title" className="relative overflow-hidden bg-[var(--ink)] text-[var(--paper)]">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(circle_at_78%_20%,color-mix(in_oklab,var(--accent)_45%,transparent),transparent_45%)]"
      />
      <div className="shell relative grid gap-12 py-16 sm:py-20 lg:grid-cols-[1.04fr_0.96fr] lg:items-center">
        <div>
          <p className="eyebrow eyebrow--light">{hero.eyebrow}</p>
          <h1
            id="page-title"
            className="mt-5 max-w-2xl text-[clamp(2.7rem,6.2vw,5.3rem)] font-semibold leading-[0.93] tracking-[-0.03em] text-[#F5F0E4]"
          >
            {hero.h1}
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-white/65 sm:text-lg">
            {hero.subheading}
          </p>
          <Actions page={page} tone="dark" className="mt-7" />
          <TrustBadges tone="dark" className="mt-6" />
          <SpecChips chips={hero.chips} spec={spec} tone="dark" className="mt-8 max-w-xl" />
        </div>

        <div className="relative mx-auto w-full max-w-sm">
          <div className="relative aspect-[4/5] rounded-[2rem] border border-white/15 bg-[#050D0A] p-3 shadow-2xl">
            <div className="relative h-full w-full overflow-hidden rounded-[1.25rem] bg-[#111]">
              <Photo name={hero.photo} priority sizes="(max-width: 1024px) 80vw, 36vw" />
              <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgba(5,13,10,0.55),transparent_38%)]" />
              <span className="demo-badge absolute left-4 top-4">Demo portrait</span>
              <div className="pointer-events-none absolute left-1/2 top-[42%] h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[var(--accent-2)]/80" />
              <div className="absolute inset-x-5 bottom-5 flex items-center justify-between text-[11px] font-bold text-white">
                <span>AU engine view</span>
                <span>{resolveSpecText("{pixels}", spec)}</span>
              </div>
            </div>
            <span className="viewfinder-corner left-4 top-4 border-l-2 border-t-2" aria-hidden="true" />
            <span className="viewfinder-corner right-4 top-4 border-r-2 border-t-2" aria-hidden="true" />
            <span className="viewfinder-corner bottom-4 left-4 border-b-2 border-l-2" aria-hidden="true" />
            <span className="viewfinder-corner bottom-4 right-4 border-b-2 border-r-2" aria-hidden="true" />
          </div>
          <div className="absolute -bottom-6 -left-5 hidden max-w-[12rem] rounded-2xl border border-white/15 bg-[#0B1D16] p-4 shadow-2xl sm:block">
            <p className="text-[11px] font-semibold text-[var(--accent-2)]">
              Studio-dark, still private
            </p>
            <p className="mt-1 text-xs leading-5 text-white/65">
              Nothing is uploaded until you choose a photo.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

function StripHero({ page, spec }: HeroProps) {
  const hero = page.hero;
  const frames = [hero.photo, hero.photoSecondary ?? hero.photo, hero.photo];

  return (
    <section aria-labelledby="page-title" className="relative overflow-hidden">
      <div className="shell relative grid gap-12 py-14 sm:py-20 lg:grid-cols-[0.86fr_1.14fr] lg:items-center">
        <div className="flex justify-center">
          <div className="relative">
            <div className="flex gap-2 rounded-[1.6rem] bg-[#111] p-3 shadow-[0_32px_70px_-30px_rgba(0,0,0,0.65)]">
              {frames.map((frame, index) => (
                <div key={`${frame}-${index}`} className="relative w-24 sm:w-32">
                  <div className="flex justify-around pb-2" aria-hidden="true">
                    {[0, 1, 2, 3, 4].map((hole) => (
                      <span key={hole} className="h-1.5 w-2.5 rounded-[2px] bg-white/35" />
                    ))}
                  </div>
                  <div className="relative aspect-[4/5] overflow-hidden rounded-sm bg-[var(--soft)]">
                    <Photo name={frame} priority={index === 0} sizes="(max-width: 640px) 26vw, 140px" alt="Demo portrait in a film-strip layout" />
                    {index === 0 ? <span className="demo-badge bottom-2 left-2 top-auto">Demo</span> : null}
                  </div>
                  <div className="flex justify-around pt-2" aria-hidden="true">
                    {[0, 1, 2, 3, 4].map((hole) => (
                      <span key={hole} className="h-1.5 w-2.5 rounded-[2px] bg-white/35" />
                    ))}
                  </div>
                </div>
              ))}
            </div>
            <div className="tape absolute -bottom-4 left-1/2 -translate-x-1/2 px-4 py-1 text-[11px] font-semibold text-[#3B2A05]">
              One child · one photo
            </div>
          </div>
        </div>

        <div>
          <p className="eyebrow">{hero.eyebrow}</p>
          <h1
            id="page-title"
            className="mt-5 max-w-2xl text-[clamp(2.6rem,5.5vw,4.9rem)] font-semibold leading-[0.94] tracking-[-0.03em] text-[var(--ink)]"
          >
            {hero.h1}
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-[var(--muted)] sm:text-lg">
            {hero.subheading}
          </p>
          <Actions page={page} className="mt-7" />
          <TrustBadges className="mt-6" />
          <SpecChips chips={hero.chips} spec={spec} className="mt-8 max-w-xl" />
        </div>
      </div>
    </section>
  );
}

const rotations = ["", "", ""];

function PlayfulHero({ page, spec }: HeroProps) {
  const hero = page.hero;
  const { first, last } = splitLastWord(hero.h1);

  return (
    <section aria-labelledby="page-title" className="relative overflow-hidden">
      <div className="shell relative grid gap-12 py-14 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <div>
          <p className="inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-white/70 px-3 py-1.5 text-[11px] font-semibold text-[var(--accent)]">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            {hero.eyebrow}
          </p>
          <h1
            id="page-title"
            className="mt-5 font-display text-[clamp(3.2rem,7.2vw,6.4rem)] leading-[0.88] tracking-[-0.035em] text-[var(--ink)]"
          >
            {first} <span className=" text-[var(--accent)]">{last}</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-8 text-[var(--muted)] sm:text-lg">
            {hero.subheading}
          </p>
          <Actions page={page} className="mt-7" />
          <div className="mt-6 flex flex-wrap gap-2">
            {hero.chips.map((chip, index) => (
              <div
                key={chip.label}
                className={`rounded-full border border-[var(--line)] bg-white/85 px-4 py-2 text-xs font-bold text-[var(--ink)] shadow-[0_8px_18px_-14px_rgba(0,0,0,0.35)] ${rotations[index % rotations.length]}`}
              >
                <span className="mr-1.5 text-[11px] text-[var(--muted)]">
                  {chip.label}
                </span>
                {resolveSpecText(chip.value, spec)}
              </div>
            ))}
          </div>
          <SmallNote />
        </div>

        <div className="relative mx-auto w-full max-w-sm pb-8 pl-4">
          <div aria-hidden="true" className="absolute -left-4 -top-4 h-28 w-28 rounded-full bg-[var(--accent-2)] opacity-70" />
          <div
            aria-hidden="true"
            className="absolute -right-3 top-1/2 h-16 w-16 rounded-full border-[6px] border-[var(--accent)]/20"
          />
          <div className="relative aspect-[4/5] overflow-hidden rounded-[48%_52%_46%_54%/42%_38%_62%_58%] border-[6px] border-white bg-[var(--soft)] shadow-[0_34px_80px_-42px_rgba(0,0,0,0.5)]">
            <Photo name={hero.photo} priority sizes="(max-width: 1024px) 80vw, 38vw" />
            <DemoTag />
          </div>
          {hero.photoSecondary ? (
            <div className="absolute -bottom-1 -left-2 h-28 w-28 overflow-hidden rounded-full border-4 border-white shadow-xl sm:h-36 sm:w-36">
              <Photo name={hero.photoSecondary} sizes="150px" alt="Demo image of an older child used on the baby passport page" />
            </div>
          ) : null}
          <div className="absolute -right-2 top-6 rounded-2xl border border-[var(--line)] bg-white px-3 py-2 text-center shadow-lg">
            <p className="text-[11px] font-semibold text-[var(--muted)]">
              No other person
            </p>
            <p className="mt-0.5 text-xs font-semibold text-[var(--ink)]">in the frame</p>
          </div>
        </div>
      </div>
    </section>
  );
}

function DocumentHero({ page, spec }: HeroProps) {
  const hero = page.hero;
  const stamp = hero.stamp ?? "AU";

  return (
    <section aria-labelledby="page-title" className="relative overflow-hidden">
      <div className="shell relative grid gap-12 py-14 sm:py-20 lg:grid-cols-[1.04fr_0.96fr] lg:items-center">
        <div>
          <p className="eyebrow">{hero.eyebrow}</p>
          <h1
            id="page-title"
            className="mt-5 max-w-2xl text-[clamp(2.5rem,5.5vw,4.8rem)] font-semibold leading-[0.94] tracking-[-0.03em] text-[var(--ink)]"
          >
            {hero.h1}
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-[var(--muted)] sm:text-lg">
            {hero.subheading}
          </p>
          <Actions page={page} className="mt-7" />
          <TrustBadges className="mt-6" />
          <SpecChips chips={hero.chips} spec={spec} className="mt-8 max-w-xl" />
        </div>

        <div className="relative mx-auto w-full max-w-md">
          <div
            aria-hidden="true"
            className="absolute -inset-4 rounded-[1.8rem] border border-[var(--ink)]/15 bg-white/40"
          />
          <div className="relative rounded-[1.25rem] border border-[var(--line)] bg-white p-5 shadow-[0_35px_80px_-44px_rgba(0,0,0,0.5)] sm:p-6">
            <div className="flex items-start justify-between gap-4 border-b border-[var(--line)] pb-4">
              <div>
                <p className="text-[11px] font-semibold text-[var(--muted)]">
                  Australian photo record
                </p>
                <p className="mt-1.5 max-w-[15rem] font-display text-2xl leading-none text-[var(--ink)]">
                  {page.useCase.documentName}
                </p>
              </div>
              <span className="photo-stamp stamp-circle flex h-14 w-14 shrink-0 items-center justify-center rounded-full text-[11px] font-semibold">
                {stamp}
              </span>
            </div>
            <div className="mt-5 grid grid-cols-[0.72fr_1.28fr] gap-4">
              <div className="relative aspect-[35/45] overflow-hidden border border-[var(--line)] bg-[var(--soft)]">
                <Photo name={hero.photo} priority sizes="(max-width: 1024px) 30vw, 160px" />
              </div>
              <div className="space-y-3">
                {[
                  ["Applicant", "83%"],
                  ["Photo date", "64%"],
                  ["Reference", "72%"],
                ].map(([label, width]) => (
                  <div key={label}>
                    <p className="text-[11px] font-semibold text-[var(--muted)]">
                      {label}
                    </p>
                    <span
                      className="mt-1 block h-2 rounded-full bg-[var(--ink)]/10"
                      style={{ width }}
                      aria-hidden="true"
                    />
                  </div>
                ))}
                <div className="rounded-xl border border-dashed border-[var(--line)] bg-[var(--paper)] p-2.5">
                  <p className="text-[11px] font-bold text-[var(--ink)]">Photo verified against AU spec</p>
                  <p className="mt-1 text-[11px] text-[var(--muted)]">{resolveSpecText("{pixels}", spec)} JPEG</p>
                </div>
              </div>
            </div>
            <div className="mt-5 flex items-center justify-between border-t border-[var(--line)] pt-3">
              <span className="text-[11px] font-semibold text-[var(--muted)]">
                Demo document
              </span>
              <span className="text-[11px] text-[var(--muted)]">Not an official form</span>
            </div>
          </div>
          <span className="demo-badge absolute left-6 top-5">Demo photo</span>
        </div>
      </div>
    </section>
  );
}

function PrintHero({ page, spec }: HeroProps) {
  const hero = page.hero;
  return (
    <section aria-labelledby="page-title" className="relative overflow-hidden">
      <div className="shell relative grid gap-12 py-14 sm:py-20 lg:grid-cols-[1.02fr_0.98fr] lg:items-center">
        <div>
          <p className="eyebrow">{hero.eyebrow}</p>
          <h1
            id="page-title"
            className="mt-5 max-w-2xl text-[clamp(2.5rem,5.3vw,4.7rem)] font-semibold leading-[0.94] tracking-[-0.03em] text-[var(--ink)]"
          >
            {hero.h1}
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-[var(--muted)] sm:text-lg">
            {hero.subheading}
          </p>
          <Actions page={page} className="mt-7" />
          <TrustBadges className="mt-6" />
          <SpecChips chips={hero.chips} spec={spec} className="mt-8 max-w-xl" />
        </div>

        <div className="relative mx-auto w-full max-w-sm">
          <div className="relative border border-[var(--line)] bg-white p-3 shadow-[0_38px_80px_-38px_rgba(0,0,0,0.55)]">
            <div className="flex items-center justify-between px-1 pb-2 text-[11px] font-semibold text-[var(--muted)]">
              <span>4 × 6 in</span>
              <span>300 DPI</span>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {[0, 1, 2, 3].map((index) => (
                <div key={index} className="relative aspect-[35/45] overflow-hidden bg-[var(--soft)]">
                  <Photo
                    name={hero.photo}
                    priority={index === 0}
                    sizes="(max-width: 1024px) 40vw, 210px"
                    alt={`Demo photo repeated in position ${index + 1} on a 4 by 6 print sheet`}
                  />
                  {index === 0 ? <span className="demo-badge bottom-2 left-2 top-auto">Demo</span> : null}
                </div>
              ))}
            </div>
            <p className="mt-3 text-center text-[11px] font-bold text-[var(--muted)]">
              Four copies · cut marks on the download
            </p>
          </div>
          <div className="tape absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 text-[11px] font-semibold text-[#3B2A05]">
            Print at 100%
          </div>
        </div>
      </div>
    </section>
  );
}

function StampHero({ page, spec }: HeroProps) {
  const hero = page.hero;
  return (
    <section aria-labelledby="page-title" className="relative overflow-hidden">
      <div className="shell relative grid gap-12 py-14 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
        <div>
          <p className="eyebrow">{hero.eyebrow}</p>
          <h1
            id="page-title"
            className="mt-5 max-w-2xl text-[clamp(2.7rem,6.2vw,5.4rem)] font-semibold leading-[0.93] tracking-[-0.03em] text-[var(--ink)]"
          >
            {hero.h1}
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-[var(--muted)] sm:text-lg">
            {hero.subheading}
          </p>
          <Actions page={page} className="mt-7" />
          <TrustBadges className="mt-6" />
          <SpecChips chips={hero.chips} spec={spec} className="mt-8 max-w-xl" />
        </div>

        <div className="relative mx-auto w-full max-w-sm pb-6 pr-6 pt-6">
          <div className="relative bg-white p-3 shadow-[0_34px_80px_-42px_rgba(0,0,0,0.55)]">
            <div className="border-2 border-dashed border-[var(--line)] p-2">
              <div className="relative aspect-[4/5] overflow-hidden bg-[var(--soft)]">
                <Photo name={hero.photo} priority sizes="(max-width: 1024px) 76vw, 34vw" />
                <DemoTag />
              </div>
              <div className="flex items-center justify-between px-1 pt-2 text-[11px] font-semibold text-[var(--muted)]">
                <span>Australia</span>
                <span>{hero.stamp ?? "Visa"} photo</span>
              </div>
            </div>
          </div>
          <div className="photo-stamp stamp-circle absolute right-0 top-6 flex h-28 w-28 flex-col items-center justify-center rounded-full bg-white/80 text-center text-[11px] font-semibold leading-4 backdrop-blur sm:h-32 sm:w-32">
            <span>Australia</span>
            <span className="text-sm">Photo</span>
            <span>Checked</span>
            <span className="mt-1 h-px w-8 bg-current" aria-hidden="true" />
          </div>
          <span className="absolute -bottom-1 -left-3 rounded-2xl border border-[var(--line)] bg-[var(--paper)] px-3 py-2 text-[11px] font-semibold text-[var(--muted)] shadow-sm">
            Demo · not a stamp
          </span>
        </div>
      </div>
    </section>
  );
}

function MinimalHero({ page, spec }: HeroProps) {
  const hero = page.hero;
  return (
    <section aria-labelledby="page-title" className="relative overflow-hidden">
      <div className="shell relative mx-auto max-w-5xl py-16 text-center sm:py-20 lg:py-24">
        <p className="eyebrow justify-center">{hero.eyebrow}</p>
        <h1
          id="page-title"
          className="mx-auto mt-6 max-w-4xl font-display text-[clamp(3.3rem,8.5vw,7.5rem)] leading-[0.88] tracking-[-0.035em] text-[var(--ink)]"
        >
          {hero.h1}
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-[var(--muted)] sm:text-lg">
          {hero.subheading}
        </p>
        <div className="mx-auto mt-9 flex flex-col items-center">
          <div className="relative w-40 sm:w-48">
            <div className="relative aspect-[4/5] overflow-hidden rounded-t-full rounded-b-[1.4rem] border border-[var(--line)] bg-[var(--soft)] shadow-[0_28px_60px_-42px_rgba(0,0,0,0.5)]">
              <Photo name={hero.photo} priority sizes="(max-width: 640px) 40vw, 200px" />
              <DemoTag />
            </div>
            <span className="absolute -bottom-3 -right-3 flex h-10 w-10 items-center justify-center rounded-full bg-[var(--accent)] text-[var(--on-accent)] shadow-lg">
              <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
            </span>
          </div>
        </div>
        <Actions page={page} align="center" className="mt-8" />
        <TrustBadges className="mt-6 justify-center" />
        <SpecChips chips={hero.chips} spec={spec} className="mx-auto mt-8 max-w-2xl text-left" />
      </div>
    </section>
  );
}

function FrameHero({ page, spec }: HeroProps) {
  const hero = page.hero;
  const path = `passport-photo.au/${page.slug}`;
  return (
    <section aria-labelledby="page-title" className="relative overflow-hidden">
      <div className="shell relative py-12 sm:py-16 lg:py-20">
        <div className="overflow-hidden rounded-[1.6rem] border border-[var(--ink)]/15 bg-white shadow-[0_35px_80px_-44px_rgba(0,0,0,0.5)]">
          <div className="flex items-center gap-3 border-b border-white/10 bg-[var(--ink)] px-4 py-3">
            <div className="flex gap-1.5" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-[#E78A7A]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#E9C46A]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#96C48A]" />
            </div>
            <div className="mx-auto flex w-full max-w-md items-center justify-center gap-2 rounded-lg bg-white/10 px-3 py-1.5 text-[11px] text-white/60">
              <span className="h-1.5 w-1.5 rounded-full bg-[#D7F171]" aria-hidden="true" />
              {path}
            </div>
            <span className="hidden text-[11px] font-bold text-white/35 sm:block">
              Preview
            </span>
          </div>
          <div className="grid gap-8 p-5 sm:p-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
            <div>
              <p className="eyebrow">{hero.eyebrow}</p>
              <h1
                id="page-title"
                className="mt-4 max-w-xl text-[clamp(2.3rem,4.6vw,4.2rem)] font-semibold leading-[0.95] tracking-[-0.03em] text-[var(--ink)]"
              >
                {hero.h1}
              </h1>
              <p className="mt-5 max-w-xl text-sm leading-7 text-[var(--muted)] sm:text-base">
                {hero.subheading}
              </p>
              <Actions page={page} className="mt-6" />
              <TrustBadges className="mt-5" />
            </div>
            <div className="relative mx-auto aspect-[4/5] w-full max-w-sm overflow-hidden rounded-[1.5rem] border border-[var(--line)] bg-[var(--soft)]">
              <Photo name={hero.photo} priority sizes="(max-width: 1024px) 70vw, 36vw" />
              <DemoTag />
              <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-white/50 bg-white/85 px-3 py-2 text-[11px] font-bold text-[var(--ink)] shadow-lg backdrop-blur">
                <span className="flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" aria-hidden="true" />
                  Processed output · {resolveSpecText("{pixels}", spec)} JPEG
                </span>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-5 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <SpecChips chips={hero.chips} spec={spec} className="w-full max-w-2xl" />
          <span className="inline-flex items-center gap-2 text-[11px] font-semibold text-[var(--muted)]">
            <span className="h-2 w-2 rounded-full bg-[var(--accent)]" aria-hidden="true" />
            No install · runs in your browser
          </span>
        </div>
      </div>
    </section>
  );
}

function PhoneHero({ page, spec }: HeroProps) {
  const hero = page.hero;
  return (
    <section aria-labelledby="page-title" className="relative overflow-hidden">
      <div className="shell relative grid gap-12 py-14 sm:py-20 lg:grid-cols-[1.06fr_0.94fr] lg:items-center">
        <div>
          <p className="eyebrow">{hero.eyebrow}</p>
          <h1
            id="page-title"
            className="mt-5 max-w-2xl text-[clamp(2.55rem,5.6vw,5rem)] font-semibold leading-[0.94] tracking-[-0.03em] text-[var(--ink)]"
          >
            {hero.h1}
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-[var(--muted)] sm:text-lg">
            {hero.subheading}
          </p>
          <Actions page={page} className="mt-7" />
          <TrustBadges className="mt-6" />
          <SpecChips chips={hero.chips} spec={spec} className="mt-8 max-w-xl" />
        </div>

        <div className="relative mx-auto w-[17rem] pb-8 sm:w-[19rem]">
          <div className="rounded-[2.8rem] border-[11px] border-[var(--ink)] bg-[var(--ink)] shadow-[0_38px_80px_-34px_rgba(0,0,0,0.6)]">
            <div className="relative overflow-hidden rounded-[2rem] bg-[var(--soft)]">
              <div className="flex items-center justify-between px-4 pt-3 text-[11px] font-semibold text-[var(--ink)]">
                <span>9:41</span>
                <span className="h-3 w-16 rounded-full bg-[var(--ink)]" aria-hidden="true" />
                <span>5G</span>
              </div>
              <div className="mx-4 mt-3 flex items-center justify-between rounded-full bg-white/75 px-3 py-1.5 text-[11px] font-bold text-[var(--muted)]">
                <span>passport-photo.au</span>
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" aria-hidden="true" />
              </div>
              <div className="relative mx-3 mt-3 aspect-[4/5] overflow-hidden rounded-2xl border border-[var(--line)]">
                <Photo name={hero.photo} priority sizes="(max-width: 1024px) 60vw, 280px" />
                <DemoTag />
              </div>
              <div className="flex items-center justify-between px-4 py-3.5 text-[11px] font-bold text-[var(--ink)]">
                <span>Photo ready</span>
                <span className="inline-flex items-center gap-1 text-[var(--accent)]">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  Spec checked
                </span>
              </div>
            </div>
          </div>
          <div className="absolute -bottom-2 -left-6 hidden rounded-2xl border border-[var(--line)] bg-white px-3 py-2 shadow-xl sm:block">
            <p className="text-[11px] font-semibold text-[var(--muted)]">
              Camera or camera roll
            </p>
            <p className="mt-0.5 text-xs font-semibold text-[var(--ink)]">HEIC welcome</p>
          </div>
          <div className="absolute -right-5 bottom-8 rounded-2xl bg-[var(--accent-2)] px-4 py-2.5 text-xs font-semibold text-[var(--ink)] shadow-xl">
            No app store
          </div>
        </div>
      </div>
    </section>
  );
}

function BlueprintHero({ page, spec }: HeroProps) {
  const hero = page.hero;
  const width = spec?.photo_spec.width_mm ?? null;
  const height = spec?.photo_spec.height_mm ?? null;
  const pixels = resolveSpecText("{pixels}", spec);

  return (
    <section aria-labelledby="page-title" className="relative overflow-hidden">
      <div className="shell relative grid gap-12 py-14 sm:py-20 lg:grid-cols-[1.04fr_0.96fr] lg:items-center">
        <div>
          <p className="eyebrow">{hero.eyebrow}</p>
          <h1
            id="page-title"
            className="mt-5 max-w-2xl text-[clamp(2.5rem,5.5vw,4.8rem)] font-semibold leading-[0.94] tracking-[-0.03em] text-[var(--ink)]"
          >
            {hero.h1}
          </h1>
          <p className="mt-6 max-w-xl text-base leading-7 text-[var(--muted)] sm:text-lg">
            {hero.subheading}
          </p>
          <Actions page={page} className="mt-7" />
          <TrustBadges className="mt-6" />
          <SpecChips chips={hero.chips} spec={spec} className="mt-8 max-w-xl" />
        </div>

        <div className="relative mx-auto w-full max-w-sm">
          <div className="relative border border-[var(--accent)]/35 bg-[linear-gradient(to_right,color-mix(in_oklab,var(--accent)_10%,transparent)_1px,transparent_1px),linear-gradient(to_bottom,color-mix(in_oklab,var(--accent)_10%,transparent)_1px,transparent_1px)] [background-size:22px_22px] p-6">
            <div className="absolute -top-2 left-6 bg-[var(--paper)] px-2 font-mono text-[11px] font-bold text-[var(--accent)]">
              AU spec · live
            </div>
            <div className="relative border-2 border-[var(--accent)] bg-white p-2 shadow-[0_28px_60px_-38px_rgba(0,0,0,0.5)]">
              <div className="relative aspect-[35/45] overflow-hidden bg-[var(--soft)]">
                <Photo name={hero.photo} priority sizes="(max-width: 1024px) 66vw, 280px" />
                <DemoTag />
                <div className="pointer-events-none absolute inset-3 border border-dashed border-white/70" aria-hidden="true" />
              </div>
              <div className="flex items-center justify-between px-1 pt-2 text-[11px] font-mono font-bold text-[var(--accent)]">
                <span>{width !== null ? `${width} mm` : "width"}</span>
                <span>{pixels}</span>
              </div>
            </div>
            <div className="absolute -right-3 top-1/2 hidden -translate-y-1/2 rotate-90 bg-[var(--paper)] px-2 font-mono text-[11px] font-bold text-[var(--muted)] sm:block">
              {height !== null ? `${height} mm tall` : "height"}
            </div>
            <div className="mt-3 flex items-center justify-between font-mono text-[11px] text-[var(--muted)]">
              <span>Head {resolveSpecText("{head}", spec)}</span>
              <span>Eye {resolveSpecText("{eye}", spec)}</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

type HeroProps = {
  page: LandingPage;
  spec: AuPhotoSpec | null;
};

export function LandingHero({ page, spec }: HeroProps) {
  const variant = page.hero.variant;
  switch (variant) {
    case "editorial":
      return <EditorialHero page={page} spec={spec} />;
    case "ticket":
      return <TicketHero page={page} spec={spec} />;
    case "passport":
      return <PassportHero page={page} spec={spec} />;
    case "camera":
      return <CameraHero page={page} spec={spec} />;
    case "strip":
      return <StripHero page={page} spec={spec} />;
    case "playful":
      return <PlayfulHero page={page} spec={spec} />;
    case "document":
      return <DocumentHero page={page} spec={spec} />;
    case "print":
      return <PrintHero page={page} spec={spec} />;
    case "stamp":
      return <StampHero page={page} spec={spec} />;
    case "minimal":
      return <MinimalHero page={page} spec={spec} />;
    case "frame":
      return <FrameHero page={page} spec={spec} />;
    case "phone":
      return <PhoneHero page={page} spec={spec} />;
    case "blueprint":
      return <BlueprintHero page={page} spec={spec} />;
    case "split":
    default:
      return <SplitHero page={page} spec={spec} />;
  }
}
