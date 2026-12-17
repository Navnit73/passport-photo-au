import type { Metadata } from "next";
import Link from "next/link";
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Info,
  Printer,
  Ruler,
  ShieldCheck,
} from "lucide-react";

import { DocumentSpecCard } from "@/components/DocumentSpecCard";
import { TrustPageShell } from "@/components/TrustPageShell";
import { SOURCE } from "@/content/sources";
import { getAustraliaSpec } from "@/lib/photo-api";
import { trustMetadata } from "@/lib/trust-seo";

export const revalidate = 43_200;

export const metadata: Metadata = trustMetadata({
  title: "Photo requirements & compliance guarantee",
  description:
    "Compare the live Australian photo spec with official passport, visa and citizenship rules. See what the engine checks, what it cannot, and the limits of our guarantee.",
  path: "/photo-requirements",
  kicker: "Requirements & compliance",
});

const officialSources = [
  SOURCE.passportPhotos,
  SOURCE.passportGuidelines,
  SOURCE.passportCameraGuide,
  SOURCE.facialImage,
  SOURCE.citizenshipPhotos,
];

export default async function PhotoRequirementsPage() {
  const spec = await getAustraliaSpec();
  const printSize = spec
    ? `${spec.photo_spec.width_mm} × ${spec.photo_spec.height_mm} mm`
    : "live spec unavailable";
  const pixelSize = spec
    ? `${spec.digital_requirements.required_resolution_px.width} × ${spec.digital_requirements.required_resolution_px.height} px`
    : "live spec unavailable";
  const headRange = spec
    ? `${spec.face_constraints.head_height_pct.min}–${spec.face_constraints.head_height_pct.max}%`
    : "live spec unavailable";
  const background = spec
    ? spec.digital_requirements.background_color.replace(/[-_]+/g, " ")
    : "live spec unavailable";

  return (
    <TrustPageShell
      current="/photo-requirements"
      title="Australian Photo Requirements & Compliance"
      intro="What the photo engine actually measures, what the official rules say, and where the two are not the same. This page is the compliance reference for the site."
      wide
      prose={false}
    >
      <div className="rounded-2xl border-2 border-[#D9A441] bg-[#FFF4D9] p-5">
        <p className="flex items-start gap-2.5 text-sm font-semibold leading-6 text-[#3B2904]">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-[#9A5B00]" aria-hidden="true" />
          The one thing to read first
        </p>
        <p className="mt-2 pl-7 text-sm leading-6 text-[#4A3412]">
          For an Australian passport, the Passport Office does not allow background removal or
          replacement and does not permit retouching. The photo engine may auto-correct a
          background and will flag it. A background-corrected result is not a passport-safe
          result: start again against a plain white or light grey wall.
        </p>
      </div>

      <section className="mt-8" aria-labelledby="live-spec-heading">
        <p className="eyebrow">Live values</p>
        <h2 id="live-spec-heading" className="mt-3 text-2xl font-semibold tracking-[-0.03em] text-[#14261F] sm:text-3xl">
          The specification the engine uses
        </h2>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-[#5C6B63]">
          These values come from the Countries API. The processing API currently exposes one
          Australian configuration, for a passport, so every page on this site uses that
          engine configuration for crop and checks. The individual document page explains the
          additional rules for that document and where a supplied photo is actually accepted.
        </p>
        <div className="mt-5">
          <DocumentSpecCard spec={spec} variant="card" />
        </div>
      </section>

      <section className="mt-10" aria-labelledby="compare-heading">
        <p className="eyebrow">Official vs engine</p>
        <h2 id="compare-heading" className="mt-3 text-2xl font-semibold tracking-[-0.03em] text-[#14261F] sm:text-3xl">
          Australian passport rules vs this photo engine
        </h2>
        <p className="mt-2 max-w-3xl text-sm leading-6 text-[#5C6B63]">
          The Passport Office sets the document requirements. The photo engine sets what this
          tool can output and check. Reading them side by side is the honest way to decide
          whether the file is right for your application.
        </p>
        <div className="mt-5 overflow-x-auto rounded-2xl border border-[#14261f]/10 bg-white">
          <table className="w-full min-w-[46rem] border-collapse text-left text-sm">
            <thead className="bg-[#F7F3E9] text-[11px] text-[#5C6B63]">
              <tr>
                <th className="px-4 py-3 font-semibold">Topic</th>
                <th className="px-4 py-3 font-semibold">Australian Passport Office</th>
                <th className="px-4 py-3 font-semibold">This engine</th>
              </tr>
            </thead>
            <tbody className="align-top text-[#3F4E46]">
              <tr className="border-t border-[#14261f]/10">
                <td className="px-4 py-3 font-bold text-[#14261F]">Print size</td>
                <td className="px-4 py-3">35–40 mm wide and 45–50 mm high.</td>
                <td className="px-4 py-3">{printSize} ({pixelSize}).</td>
              </tr>
              <tr className="border-t border-[#14261f]/10">
                <td className="px-4 py-3 font-bold text-[#14261F]">Face size</td>
                <td className="px-4 py-3">Chin to crown 32–36 mm.</td>
                <td className="px-4 py-3">Head height {headRange} of the image.</td>
              </tr>
              <tr className="border-t border-[#14261f]/10">
                <td className="px-4 py-3 font-bold text-[#14261F]">Background</td>
                <td className="px-4 py-3">Plain white or light grey; no shadows or texture. No removal or replacement of the background.</td>
                <td className="px-4 py-3 capitalize">{background || "Live value"}; the engine can auto-correct and flags it. That edit is not suitable for an Australian passport.</td>
              </tr>
              <tr className="border-t border-[#14261f]/10">
                <td className="px-4 py-3 font-bold text-[#14261F]">Retouching</td>
                <td className="px-4 py-3">No retouching, filters or edits; moles, wrinkles and scars must not be removed.</td>
                <td className="px-4 py-3">No face retouching. Background correction is the one edit the engine may apply, and it is reported.</td>
              </tr>
              <tr className="border-t border-[#14261f]/10">
                <td className="px-4 py-3 font-bold text-[#14261F]">Print method</td>
                <td className="px-4 py-3">Dye-sublimation on heavy glossy paper, minimum 200 gsm. Inkjet prints are not accepted.</td>
                <td className="px-4 py-3">A 4 × 6 in sheet with four copies at 300 DPI. The file is useful, but a home inkjet print is not a passport print.</td>
              </tr>
              <tr className="border-t border-[#14261f]/10">
                <td className="px-4 py-3 font-bold text-[#14261F]">Recency</td>
                <td className="px-4 py-3">Less than six months old.</td>
                <td className="px-4 py-3">Not checked by the engine. You must confirm the capture date.</td>
              </tr>
              <tr className="border-t border-[#14261f]/10">
                <td className="px-4 py-3 font-bold text-[#14261F]">Expression</td>
                <td className="px-4 py-3">Neutral expression and eyes open; for under-threes an open mouth is acceptable.</td>
                <td className="px-4 py-3">Not returned by the engine. Check the photo yourself.</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs leading-5 text-[#5C6B63]">
          Official summary drawn from the linked Australian Passport Office pages and camera
          operator guidance. Engine values are live from the Countries API. Always use the
          official page for your application as the final check.
        </p>
      </section>

      <section className="mt-10 grid gap-4 lg:grid-cols-2" aria-labelledby="checks-heading">
        <div>
          <p className="eyebrow">Checked</p>
          <h2 id="checks-heading" className="mt-3 text-2xl font-semibold tracking-[-0.03em] text-[#14261F] sm:text-3xl">
            What the engine measures
          </h2>
          <ul className="mt-4 space-y-2.5">
            {[
              "Output dimensions against the Countries API target",
              "Head height as a percentage of the image",
              "Eye-line position and top margin",
              "Background validity and whether it corrected the background",
              "File size and output format",
              "Face detection for the crop",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm leading-6 text-[#3F4E46]">
                <CheckCircle2 className="mt-1 h-4 w-4 shrink-0 text-[#0F5D46]" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="eyebrow">Not measured</p>
          <h2 className="mt-3 text-2xl font-semibold tracking-[-0.03em] text-[#14261F] sm:text-3xl">
            What you still have to check
          </h2>
          <ul className="mt-4 space-y-2.5">
            {[
              "Expression, eyes open and mouth position",
              "Glasses, reflections, hair and head coverings",
              "Whether the photo is a true likeness and less than six months old",
              "Whether the background was edited and whether editing is allowed",
              "Paper type, dye-sublimation and print quality",
              "The full application checklist for a visa, licence or card",
            ].map((item) => (
              <li key={item} className="flex items-start gap-2 text-sm leading-6 text-[#3F4E46]">
                <Info className="mt-1 h-4 w-4 shrink-0 text-[#9A5B00]" aria-hidden="true" />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="mt-10 rounded-[1.5rem] border border-[#14261f]/10 bg-[#F8F5EC] p-5 sm:p-6" aria-labelledby="guarantee-heading">
        <p className="eyebrow">Compliance guarantee</p>
        <h2 id="guarantee-heading" className="mt-3 text-2xl font-semibold tracking-[-0.03em] text-[#14261F] sm:text-3xl">
          The guarantee we can make — and the one we cannot
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div className="rounded-2xl border border-[#0F5D46]/20 bg-white p-4">
            <p className="flex items-center gap-2 text-sm font-semibold text-[#0F5D46]">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              We will fix technical faults
            </p>
            <p className="mt-2 text-xs leading-5 text-[#5C6B63]">
              If our processing or download breaks, produces malformed files or generates the
              wrong print sheet, we will redo it free. Email us with the result ID.
            </p>
          </div>
          <div className="rounded-2xl border border-[#D9A441]/40 bg-[#FFF8E8] p-4">
            <p className="flex items-center gap-2 text-sm font-semibold text-[#6B4700]">
              <AlertTriangle className="h-4 w-4" aria-hidden="true" />
              We cannot guarantee acceptance
            </p>
            <p className="mt-2 text-xs leading-5 text-[#5A4317]">
              Only the issuing authority can accept the photo. We show measurable checks, but a
              successful processing result is not an official approval.
            </p>
          </div>
        </div>
      </section>

      <section className="mt-10" aria-labelledby="other-docs-heading">
        <p className="eyebrow">Beyond passports</p>
        <h2 id="other-docs-heading" className="mt-3 text-2xl font-semibold tracking-[-0.03em] text-[#14261F] sm:text-3xl">
          Visa, citizenship, licence and card photos are not all the same
        </h2>
        <div className="mt-5 grid gap-3 md:grid-cols-2">
          <div className="rounded-2xl border border-[#14261f]/10 bg-white p-4">
            <p className="flex items-center gap-2 text-sm font-semibold text-[#14261F]">
              <Ruler className="h-4 w-4 text-[#0F5D46]" aria-hidden="true" />
              Citizenship photos
            </p>
            <p className="mt-2 text-xs leading-6 text-[#5C6B63]">
              Home Affairs prefers a 1200 × 1600 px JPEG for the online citizenship photograph
              and says it does not recommend online photo services. The engine outputs a
              smaller file. Check the current requirement before using it.
            </p>
          </div>
          <div className="rounded-2xl border border-[#14261f]/10 bg-white p-4">
            <p className="flex items-center gap-2 text-sm font-semibold text-[#14261F]">
              <Printer className="h-4 w-4 text-[#0F5D46]" aria-hidden="true" />
              Licence and card photos
            </p>
            <p className="mt-2 text-xs leading-6 text-[#5C6B63]">
              Most state road authorities and card agencies capture the photo in person. Some
              offer limited photo-kit routes for people who cannot attend. A standard online
              renewal usually reuses the photo already on file.
            </p>
          </div>
          <div className="rounded-2xl border border-[#14261f]/10 bg-white p-4">
            <p className="text-sm font-semibold text-[#14261F]">Visa applications</p>
            <p className="mt-2 text-xs leading-6 text-[#5C6B63]">
              A facial image generally needs to be recent, full-face, colour and on a plain
              light background. Some visa forms still ask for 45 × 35 mm prints. Use the
              document checklist for your subclass.
            </p>
          </div>
          <div className="rounded-2xl border border-[#14261f]/10 bg-white p-4">
            <p className="text-sm font-semibold text-[#14261F]">Privacy and photo retention</p>
            <p className="mt-2 text-xs leading-6 text-[#5C6B63]">
              We do not have a database of uploads. The processing provider hosts the original
              and result, and we do not control its retention. Read the{" "}
              <Link href="/privacy-policy" className="font-bold text-[#0F5D46] underline underline-offset-4">
                privacy policy
              </Link>{" "}
              before uploading sensitive photos.
            </p>
          </div>
        </div>
      </section>

      <section className="mt-10" aria-labelledby="sources-heading">
        <p className="eyebrow">Sources</p>
        <h2 id="sources-heading" className="mt-3 text-2xl font-semibold tracking-[-0.03em] text-[#14261F] sm:text-3xl">
          Check the official pages yourself
        </h2>
        <ul className="mt-4 space-y-2">
          {officialSources.map((source) => (
            <li key={source.url}>
              <a
                href={source.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-start gap-1.5 text-sm font-semibold text-[#0F5D46] underline decoration-[#0F5D46]/30 underline-offset-4 hover:decoration-[#0F5D46]"
              >
                {source.label}
                <ExternalLink className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </a>
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/#photo-tool" className="btn-primary">
          Make a photo
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
        <Link href="/faq" className="btn-secondary">
          Read the FAQ hub
        </Link>
      </div>
    </TrustPageShell>
  );
}
