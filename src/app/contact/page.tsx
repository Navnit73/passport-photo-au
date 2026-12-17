import type { Metadata } from "next";
import Link from "next/link";
import {
  Clock3,
  Mail,
  MapPin,
  Phone,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";

import { TrustPageShell } from "@/components/TrustPageShell";
import { business } from "@/lib/site";
import { trustMetadata } from "@/lib/trust-seo";

export const metadata: Metadata = trustMetadata({
  title: "Contact",
  description:
    "Contact Passport Photo AU for help with a photo, a privacy request or a correction. Find the email address, phone number, address and what to include.",
  path: "/contact",
  kicker: "Contact Passport Photo AU",
});

export default function ContactPage() {
  const tel = business.phone.replace(/[^\d+]/g, "");

  return (
    <TrustPageShell
      current="/contact"
      title="Contact Passport Photo AU"
      intro="Questions about the tool, a failed upload, a privacy request or a correction? Here is how to reach us — and what to include so we can help faster."
      pageType="ContactPage"
      prose={false}
    >
      <div className="grid gap-3 sm:grid-cols-2">
        <a href={`mailto:${business.email}`} className="group rounded-2xl border border-[#14261f]/10 bg-white p-5 transition-colors hover:border-[#0F5D46]/40">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#F0F5EA] text-[#0F5D46]">
            <Mail className="h-5 w-5" aria-hidden="true" />
          </span>
          <p className="mt-4 text-[11px] font-semibold text-[#5C6B63]">Email</p>
          <p className="mt-1 break-all text-base font-semibold text-[#14261F] group-hover:text-[#0F5D46]">{business.email}</p>
          <p className="mt-2 text-xs leading-5 text-[#5C6B63]">Best for photo issues, corrections and privacy requests.</p>
        </a>
        <a href={`tel:${tel}`} className="group rounded-2xl border border-[#14261f]/10 bg-white p-5 transition-colors hover:border-[#0F5D46]/40">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#F0F5EA] text-[#0F5D46]">
            <Phone className="h-5 w-5" aria-hidden="true" />
          </span>
          <p className="mt-4 text-[11px] font-semibold text-[#5C6B63]">Phone</p>
          <p className="mt-1 text-base font-semibold text-[#14261F] group-hover:text-[#0F5D46]">{business.phone}</p>
          <p className="mt-2 text-xs leading-5 text-[#5C6B63]">During support hours. Email is usually faster for photo-specific issues.</p>
        </a>
        <div className="rounded-2xl border border-[#14261f]/10 bg-white p-5">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#F0F5EA] text-[#0F5D46]">
            <MapPin className="h-5 w-5" aria-hidden="true" />
          </span>
          <p className="mt-4 text-[11px] font-semibold text-[#5C6B63]">Business address</p>
          <p className="mt-1 text-sm font-semibold leading-6 text-[#14261F]">{business.address}</p>
          <p className="mt-1 text-xs leading-5 text-[#5C6B63]">Postal: {business.postalAddress}</p>
        </div>
        <div className="rounded-2xl border border-[#14261f]/10 bg-white p-5">
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#F0F5EA] text-[#0F5D46]">
            <Clock3 className="h-5 w-5" aria-hidden="true" />
          </span>
          <p className="mt-4 text-[11px] font-semibold text-[#5C6B63]">Support hours</p>
          <p className="mt-1 text-sm font-semibold leading-6 text-[#14261F]">{business.hours}</p>
          <p className="mt-1 text-xs leading-5 text-[#5C6B63]">We aim to answer email within two business days.</p>
        </div>
      </div>

      <div className="legal-prose mt-8">
        <h2>What to include</h2>
        <ul>
          <li>
            For a failed upload: the error message, the approximate time, and what type of image
            you used (JPG, PNG or HEIC).
          </li>
          <li>
            For a processing issue: the result ID shown under the download, plus the browser and
            device you used.
          </li>
          <li>
            For a correction: the page URL and a link to the official source that supports the
            correction.
          </li>
          <li>
            For a privacy request: the approximate time of processing and the result ID. We do
            not need the photo itself.
          </li>
        </ul>
        <p>
          <strong>Please do not email identity documents, passport scans or a full photo</strong>{" "}
          unless we specifically ask for it. We do not need them to investigate a processing or
          download issue.
        </p>
      </div>

      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <div className="rounded-2xl border border-[#E4C26D] bg-[#FFF7E4] p-4">
          <p className="flex items-center gap-2 text-xs font-semibold text-[#4A3205]">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            What we can help with
          </p>
          <ul className="mt-3 space-y-2 text-xs leading-5 text-[#5A4317]">
            <li>Photo tool errors and broken downloads</li>
            <li>Privacy and photo-deletion requests</li>
            <li>Corrections to a requirement or source link</li>
            <li>Accessibility problems with this site</li>
          </ul>
        </div>
        <div className="rounded-2xl border border-[#14261f]/10 bg-[#F8F5EC] p-4">
          <p className="flex items-center gap-2 text-xs font-semibold text-[#14261F]">
            <ShieldAlert className="h-4 w-4 text-[#8A4418]" aria-hidden="true" />
            What we cannot do
          </p>
          <ul className="mt-3 space-y-2 text-xs leading-5 text-[#5C6B63]">
            <li>Lodge a passport, visa, licence or card application</li>
            <li>Give migration, legal or document-verification advice</li>
            <li>Change a decision made by a government agency</li>
            <li>Guarantee a photo will be accepted by that agency</li>
          </ul>
        </div>
      </div>

      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/privacy-policy" className="btn-secondary">
          Read the privacy policy
        </Link>
        <Link href="/photo-requirements" className="btn-primary">
          Check photo requirements
        </Link>
      </div>
    </TrustPageShell>
  );
}
