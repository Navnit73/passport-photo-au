import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Camera,
  Download,
  LockKeyhole,
  MonitorSmartphone,
  ScanFace,
  Server,
  ShieldCheck,
} from "lucide-react";

import { DocumentSpecCard } from "@/components/DocumentSpecCard";
import { TrustPageShell } from "@/components/TrustPageShell";
import { JsonLd } from "@/components/seo/JsonLd";
import { getAustraliaSpec } from "@/lib/photo-api";
import { absoluteUrl, siteUrl } from "@/lib/site";
import { trustMetadata } from "@/lib/trust-seo";

export const revalidate = 43_200;

export const metadata: Metadata = trustMetadata({
  title: "How it works",
  description:
    "See how Passport Photo AU turns a portrait into an Australian-standard photo: browser preview, server-side processing, face and background checks, then download.",
  path: "/how-it-works",
  kicker: "How it works",
});

const steps = [
  {
    Icon: MonitorSmartphone,
    title: "Your browser prepares a preview",
    copy: "Choose a JPG, PNG or HEIC image. The browser validates the type and size, converts HEIC where needed, displays a local preview and reads the image dimensions. Nothing has been uploaded yet.",
  },
  {
    Icon: Server,
    title: "The server sends the request",
    copy: "When you choose a photo, the image goes to our route handler. The handler validates the file signature and dimensions, then calls the AU Process API. The API key stays on the server.",
  },
  {
    Icon: ScanFace,
    title: "The engine crops and checks",
    copy: "Face detection sets the crop. The engine measures head height, eye line, top margin, background status and file properties against the Countries API configuration.",
  },
  {
    Icon: Download,
    title: "You review and download",
    copy: "We show the measured checks and both formats: a 413 × 531 px JPEG and a 4 × 6 print sheet with four copies. You decide whether to use the result.",
  },
];

export default async function HowItWorksPage() {
  const spec = await getAustraliaSpec();

  return (
    <TrustPageShell
      current="/how-it-works"
      title="How Passport Photo AU Works"
      intro="A short, transparent walk-through of the product flow — from a photo in your camera roll to a file you can attach or print."
      wide
      prose={false}
    >
      <div className="grid gap-3 sm:grid-cols-2">
        {steps.map(({ Icon, title, copy }, index) => (
          <div key={title} className="rounded-2xl border border-[#14261f]/10 bg-[#F8F5EC] p-5">
            <div className="flex items-center justify-between">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#0F5D46]">
                <Icon className="h-5 w-5" aria-hidden="true" />
              </span>
              <span className="font-mono text-[11px] font-bold text-[#5C6B63]">0{index + 1}</span>
            </div>
            <h2 className="mt-4 text-base font-semibold text-[#14261F]">{title}</h2>
            <p className="mt-2 text-sm leading-6 text-[#5C6B63]">{copy}</p>
          </div>
        ))}
      </div>

      <div className="mt-6 rounded-2xl border border-[#14261f]/10 bg-[#0B2E25] p-5 text-[#F4EFE3] sm:p-6">
        <p className="text-[11px] font-semibold text-[#D7F171]">
          The security boundary
        </p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <div className="flex items-start gap-3">
            <LockKeyhole className="mt-0.5 h-5 w-5 shrink-0 text-[#D7F171]" aria-hidden="true" />
            <p className="text-sm leading-6 text-white/70">
              The photo API key is never bundled into the browser. The browser talks to our
              route handler; the route handler talks to the photo service.
            </p>
          </div>
          <div className="flex items-start gap-3">
            <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#D7F171]" aria-hidden="true" />
            <p className="text-sm leading-6 text-white/70">
              We have no account system or upload database. The photo is processed for the
              request you start, then the provider hosts the result for download.
            </p>
          </div>
        </div>
      </div>

      <div className="mt-8">
        <p className="eyebrow">The live spec</p>
        <h2 className="mt-3 text-2xl font-semibold tracking-[-0.03em] text-[#14261F] sm:text-3xl">
          What the engine is checking against
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-[#5C6B63]">
          These values are read from the Countries API. The engine uses them for every photo
          processed by the tool.
        </p>
        <div className="mt-5">
          <DocumentSpecCard spec={spec} variant="card" />
        </div>
      </div>

      <div className="mt-8">
        <p className="eyebrow">The honest limits</p>
        <h2 className="mt-3 text-2xl font-semibold tracking-[-0.03em] text-[#14261F] sm:text-3xl">
          What the engine cannot see
        </h2>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {[
            "Whether the face is a true likeness or was retouched",
            "Whether the eyes are open or the expression is neutral",
            "Glasses, reflections, hair across the face or head coverings",
            "Whether the photo is less than six months old",
            "Print quality, paper weight or dye-sublimation",
            "The full document checklist for a visa or licence",
          ].map((item) => (
            <div key={item} className="rounded-2xl border border-[#14261f]/10 bg-[#F8F5EC] px-4 py-3 text-xs leading-5 text-[#5C6B63]">
              {item}
            </div>
          ))}
        </div>
      </div>

      <div className="legal-prose mt-8">
        <h2>What happens to the photo</h2>
        <p>
          Nothing is uploaded until you choose a photo, then processing starts straight away. It is server-side and
          the result is delivered through this site so the download has a filename. The
          processing provider and its image host may retain the original and result; see the{" "}
          <Link href="/privacy-policy">privacy policy</Link> for the retention and deletion
          position. Read the <Link href="/photo-requirements">photo requirements</Link> before
          you upload an application photo.
        </p>
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/#photo-tool" className="btn-primary">
          <Camera className="h-4 w-4" aria-hidden="true" />
          Try the photo tool
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
        <Link href="/photo-requirements" className="btn-secondary">
          Read the requirements
        </Link>
      </div>

      <JsonLd
        data={{
          "@type": "HowTo",
          "@id": `${siteUrl}/how-it-works#howto`,
          name: "How to make an Australian-standard photo with Passport Photo AU",
          description:
            "Choose a portrait, let the AU engine crop and check it, then download a JPEG or 4 x 6 print sheet.",
          totalTime: "PT1M",
          step: steps.map((step, index) => ({
            "@type": "HowToStep",
            position: index + 1,
            name: step.title,
            text: step.copy,
            url: absoluteUrl("/how-it-works#step-" + (index + 1)),
          })),
        }}
      />
    </TrustPageShell>
  );
}
