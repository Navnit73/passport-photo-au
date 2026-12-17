import type { Metadata } from "next";
import Link from "next/link";
import {
  BadgeCheck,
  BookOpen,
  Camera,
  Mail,
  ScanFace,
  ShieldCheck,
} from "lucide-react";

import { TrustPageShell } from "@/components/TrustPageShell";
import { business, site } from "@/lib/site";
import { trustMetadata } from "@/lib/trust-seo";

export const metadata: Metadata = trustMetadata({
  title: "About us",
  description:
    "Passport Photo AU is an independent Australian photo-preparation site with live API specs, honest checks and clear limits. Read who we are and how we work.",
  path: "/about",
  kicker: "About Passport Photo AU",
});

const principles = [
  {
    Icon: ScanFace,
    title: "Show the measurements",
    copy: "We display the engine's height, eye-line, top-margin, background and file checks instead of inventing an acceptance score.",
  },
  {
    Icon: ShieldCheck,
    title: "Respect the rules",
    copy: "We say when a document captures the photo in person or forbids background editing, even when that makes the product less useful.",
  },
  {
    Icon: BadgeCheck,
    title: "No fake proof",
    copy: "There are no purchased reviews, invented staff profiles, star ratings or success percentages on this site.",
  },
];

export default function AboutPage() {
  return (
    <TrustPageShell
      current="/about"
      title="About Passport Photo AU"
      intro="An independent Australian photo-preparation tool, built around a live API specification and a simple idea: show the checks and be clear about the limits."
      pageType="AboutPage"
      prose={false}
    >
      <div className="grid gap-3 sm:grid-cols-3">
        {principles.map(({ Icon, title, copy }) => (
          <div key={title} className="rounded-2xl border border-[#14261f]/10 bg-[#F8F5EC] p-4">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-[#0F5D46]">
              <Icon className="h-4 w-4" aria-hidden="true" />
            </span>
            <h2 className="mt-3 text-sm font-semibold text-[#14261F]">{title}</h2>
            <p className="mt-1.5 text-xs leading-5 text-[#5C6B63]">{copy}</p>
          </div>
        ))}
      </div>

      <div className="legal-prose mt-8">
        <h2>What this site does</h2>
        <p>
          {site.name} turns a portrait into an Australian passport, visa, licence or card photo
          in the browser. The Countries API supplies the Australian photo configuration; the
          Process API performs face detection, cropping, background checks and export. Our
          server routes keep the API key away from the browser and return a JPEG plus a 4 × 6
          print-sheet option.
        </p>
        <p>
          The tool is independent of every government agency. It prepares a file — it does not
          lodge an application, verify identity, assess a visa or decide whether a document is
          issued. Those decisions remain with the authority named on each page.
        </p>

        <h2>Why it exists</h2>
        <p>
          Most passport-photo failures are boring: the head is too small, the crop cuts off a
          chin, the background was edited, the photo is months old, or the print was made on the
          wrong paper. Our approach is to make the technical checks visible and to flag the
          issues that the engine cannot see. For example, the photo engine can correct a
          background automatically, but the Australian Passport Office does not allow
          background replacement. We would rather tell you that than let you discover it in a
          rejection email.
        </p>
        <p>
          We also link the official source for each document type so you can check the current
          rule. The{" "}
          <Link href="/photo-requirements">photo requirements page</Link> compares the API
          configuration with published official requirements, including the limitations.
        </p>

        <h2>How we handle photos</h2>
        <p>
          We do not have user accounts, a photo gallery or a database of uploads. Nothing is
          uploaded until you choose a photo; the photo you choose is then sent to the
          processing API straight away. The original is held in memory on our server for the request and is
          not written to disk. The processing service may store the original and processed
          image to generate the download link; its retention is not controlled by us. The{" "}
          <Link href="/privacy-policy">privacy policy</Link> sets out the full position and how
          to request deletion.
        </p>

        <h2>Business details</h2>
        <p>
          The site is operated by {business.legalEntity}. The business details below are shown
          so the operator is never hidden; they can be updated through the site&apos;s
          environment configuration without a code change.
        </p>
      </div>

      <div className="mt-6 grid gap-3 rounded-2xl border border-[#14261f]/10 bg-[#F8F5EC] p-4 sm:grid-cols-2">
        <div>
          <p className="text-[11px] font-semibold text-[#5C6B63]">Legal entity</p>
          <p className="mt-1 text-sm font-bold text-[#14261F]">{business.legalEntity}</p>
        </div>
        <div>
          <p className="text-[11px] font-semibold text-[#5C6B63]">ABN</p>
          <p className="mt-1 text-sm font-bold text-[#14261F]">{business.abn}</p>
        </div>
        <div>
          <p className="text-[11px] font-semibold text-[#5C6B63]">Email</p>
          <a href={`mailto:${business.email}`} className="mt-1 inline-flex items-center gap-1.5 text-sm font-bold text-[#0F5D46] underline underline-offset-4">
            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
            {business.email}
          </a>
        </div>
        <div>
          <p className="text-[11px] font-semibold text-[#5C6B63]">Address</p>
          <p className="mt-1 text-sm font-bold text-[#14261F]">{business.address}</p>
        </div>
      </div>

      <div className="legal-prose mt-8">
        <h2 id="image-credits">Image credits and demo photos</h2>
        <p>
          Every face image on this site is a demo asset used to illustrate a crop, frame or
          before/after example. None is a customer, applicant or client. Demo portraits come
          from the site owner&apos;s PixPassport project assets. The baby photo is by juliane
          Monari on{" "}
          <a href="https://www.pexels.com/photo/face-of-baby-18346368/" target="_blank" rel="noopener noreferrer">Pexels</a>{" "}
          (Pexels licence). The child portrait is by MD Duran on{" "}
          <a href="https://unsplash.com/photos/a-little-girl-looking-at-the-camera-with-a-serious-look-on-her-face-IkZ6_UTvoxo" target="_blank" rel="noopener noreferrer">Unsplash</a>{" "}
          (Unsplash licence). The remaining demo portraits come from the PixPassport project.
        </p>

        <h2>Editorial responsibility</h2>
        <p>
          The site owner is the publisher and is responsible for final review before changes go
          live. The{" "}
          <Link href="/editorial-policy">editorial and accuracy policy</Link> explains how pages
          are sourced, how corrections are handled and what we will not publish.
        </p>
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/how-it-works" className="btn-primary">
          <BookOpen className="h-4 w-4" aria-hidden="true" />
          See how it works
        </Link>
        <Link href="/contact" className="btn-secondary">
          <Camera className="h-4 w-4" aria-hidden="true" />
          Contact us
        </Link>
      </div>
    </TrustPageShell>
  );
}
