import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Baby,
  BookOpen,
  Briefcase,
  Car,
  CreditCard,
  Download,
  Plane,
  ScanFace,
  ShieldCheck,
} from "lucide-react";

import { AustraliaPhotoGuide } from "@/components/AustraliaPhotoGuide";
import { DocumentSpecCard } from "@/components/DocumentSpecCard";
import { FAQ } from "@/components/FAQ";
import { JsonLd } from "@/components/seo/JsonLd";
import { LazyPhotoStudio } from "@/components/tool/LazyPhotoStudio";
import { landingPages } from "@/content";
import type { FaqItem } from "@/content/types";
import type { AuPhotoSpec, CountryOption } from "@/lib/photo-types";
import { sampleAfter, sampleBefore } from "@/lib/photos";
import { siteUrl } from "@/lib/site";
import { resolveSpecText } from "@/lib/spec-format";

const homeFaqs: FaqItem[] = [
  {
    question: "What is the AU passport photo size?",
    answer:
      "Printed photos must be 35–40 mm wide and 45–50 mm high, with the face 32–36 mm from chin to crown.",
  },
  {
    question: "Can I get an Australia passport photo online and print it?",
    answer:
      "You can prepare the image here. Passport prints must be professionally printed on glossy paper of at least 200 gsm, so don’t use a home printer.",
  },
  {
    question: "Will my Australia passport photo be accepted?",
    answer:
      "We can’t guarantee it. The Australian Passport Office makes the final decision. It does not recommend online photo services or apps, and recommends professional photo providers.",
  },
  {
    question: "Is Passport Photo AU free to use?",
    answer:
      "No. The price in your local currency is shown on the preview page after your photo is processed. There is no account or subscription.",
  },
  {
    question: "Can I use the tool for a child or baby passport photo?",
    answer:
      "Yes. Use a clear, front-facing photo with the whole face visible, a plain light background and no one else in the frame. For children under three, an open mouth is accepted.",
  },
  {
    question: "Do you store my photos?",
    answer:
      "We do not keep an account, photo library or database of uploads. Our provider processes the photo and may store the original and result for download. See the privacy policy.",
  },
];

const documentCards = [
  {
    title: "Passport",
    copy: "Check an AU passport photo, get the size in pixels, or print a 4 × 6 sheet.",
    href: "/australian-passport-photo-checker",
    linkLabel: "AU passport photo checker",
    Icon: BookOpen,
  },
  {
    title: "Visa",
    copy: "Facial images and passport-style photos for visitor, student and skilled visas.",
    href: "/australia-visa-photo",
    linkLabel: "Australian visa photo",
    Icon: Plane,
  },
  {
    title: "Family",
    copy: "Practical guides and the same engine for babies, newborns and children.",
    href: "/baby-passport-photo-australia",
    linkLabel: "Baby passport photo",
    Icon: Baby,
  },
  {
    title: "Licence",
    copy: "Photo-kit routes and in-person rules for every Australian state and territory.",
    href: "/nsw-driver-licence-photo",
    linkLabel: "NSW driver licence photo",
    Icon: Car,
  },
  {
    title: "Proof of age",
    copy: "What card agencies accept, where photo kits fit and when a photo is captured in person.",
    href: "/proof-of-age-card-photo",
    linkLabel: "Proof of Age card photo",
    Icon: CreditCard,
  },
  {
    title: "Working with children",
    copy: "The Victorian photo upload rules and how the process differs in NSW.",
    href: "/working-with-children-check-photo",
    linkLabel: "WWCC photo",
    Icon: Briefcase,
  },
];

const countryLinks = [
  { href: "/passport-photo-checker", label: "Any country" },
  { href: "/uk-passport-photo-requirements-tool", label: "UK" },
  { href: "/new-zealand-passport-photo-checker", label: "NZ" },
  { href: "/indian-passport-size-photograph", label: "India" },
  { href: "/sri-lanka-passport-photo-editor", label: "Sri Lanka" },
  { href: "/nepal-passport-photo-editor", label: "Nepal" },
  { href: "/icao-standard-photograph", label: "ICAO" },
];

const stateLinks = [
  { href: "/nsw-driver-licence-photo", label: "NSW" },
  { href: "/vic-driver-licence-photo", label: "VIC" },
  { href: "/qld-driver-licence-photo", label: "QLD" },
  { href: "/wa-driver-licence-photo", label: "WA" },
  { href: "/sa-driver-licence-photo", label: "SA" },
  { href: "/tas-driver-licence-photo", label: "TAS" },
  { href: "/act-driver-licence-photo", label: "ACT" },
  { href: "/nt-driver-licence-photo", label: "NT" },
];

function HomeHero({ spec, countries }: { spec: AuPhotoSpec | null; countries: CountryOption[] }) {
  return (
    <section className="bg-white text-[var(--ink)]">
      <div className="shell grid gap-8 pb-10 pt-8 sm:pb-16 sm:pt-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,30rem)] lg:items-center lg:gap-16 lg:py-20 xl:grid-cols-[minmax(0,1fr)_minmax(0,32rem)]">
        <div>
          <h1 className="mt-4 max-w-xl text-[2.25rem] font-semibold leading-[1.05] tracking-[-0.03em] sm:text-5xl lg:text-[3.5rem]">
            Australia Passport Photo Online
          </h1>
          <p className="mt-4 max-w-lg text-base leading-7 text-[var(--muted)]">
            Make an Australian passport photo online from one clear portrait. We crop it, check the
            face and background, and give you a JPEG and a 4 × 6 print sheet in under a minute.
            Other countries are supported too.
          </p>

          <figure className="mt-10 hidden flex-wrap items-center gap-6 sm:flex">
            <div className="relative h-[9.9rem] w-[9.9rem] shrink-0 overflow-hidden rounded-xl">
              <Image src={sampleBefore.src} alt={sampleBefore.alt} fill sizes="158px" className="object-cover" />
            </div>
            <ArrowRight className="h-5 w-5 shrink-0 text-[var(--muted)]" aria-hidden="true" />
            <div className="relative h-[17.6rem] w-[17.6rem] shrink-0">
              <Image
                src={sampleAfter.src}
                alt={sampleAfter.alt}
                fill
                priority
                sizes="282px"
                className="object-contain mix-blend-multiply"
              />
            </div>
            <figcaption className="mb-1 min-w-0 text-sm leading-6 text-[var(--muted)]">
              <span className="block font-medium text-[var(--ink)]">Example result</span>
              <span className="block font-mono text-xs tabular-nums">
                {resolveSpecText("{size}", spec)} · {resolveSpecText("{pixels}", spec)}
              </span>
              <span className="block font-mono text-xs">
                {resolveSpecText("{background}", spec)} background
              </span>
            </figcaption>
          </figure>
        </div>

        <LazyPhotoStudio
          countries={countries}
          uploaderHeading="Make your photo"
          uploaderSubheading="Pick your country, then choose a front-facing photo against a plain wall"
          variant="card"
        />
      </div>
    </section>
  );
}

export function HomePage({ spec, countries }: { spec: AuPhotoSpec | null; countries: CountryOption[] }) {
  return (
    <div className="site-page">
      <HomeHero spec={spec} countries={countries} />

      <section aria-label="At a glance" className="border-b border-[var(--line)] bg-white">
        <dl className="shell grid grid-cols-3 divide-x divide-[var(--line)]">
          {[
            [String(countries.length), countries.length === 1 ? "country" : "countries supported"],
            [String(landingPages.length), "document guides"],
            ["4 × 6", "print sheet included"],
          ].map(([value, label]) => (
            <div key={label} className="px-3 py-5 first:pl-0 sm:px-8 sm:py-6">
              <dt className="sr-only">{label}</dt>
              <dd>
                <span className="block font-mono text-xl text-[var(--ink)] tabular-nums sm:text-2xl">{value}</span>
                <span className="mt-1 block text-xs leading-5 text-[var(--muted)] sm:text-sm">{label}</span>
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <AustraliaPhotoGuide />

      <section id="documents" className="scroll-mt-20 py-14 sm:py-20">
        <div className="shell">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <h2 className="text-3xl font-semibold tracking-[-0.025em] text-[var(--ink)] sm:text-4xl">
                Start with the form in front of you
              </h2>
              <p className="mt-3 text-base leading-7 text-[var(--muted)]">
                Each guide covers one document&apos;s photo rules and caveats. The photo tool is the
                same on every page.
              </p>
            </div>
            <Link href="/photo-requirements" className="text-link inline-flex items-center gap-1 text-sm">
              Read the photo rules
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {documentCards.map(({ title, copy, href, linkLabel, Icon }) => (
              <li key={title}>
                <Link href={href} className="group flex h-full gap-4 rounded-2xl bg-[var(--paper)] p-5 transition-colors">
                  <Icon className="mt-0.5 h-5 w-5 shrink-0 text-[var(--muted)] transition-colors group-hover:text-[var(--accent)]" aria-hidden="true" />
                  <span className="min-w-0 flex-1">
                    <span className="flex items-center justify-between gap-2">
                      <span className="text-base font-semibold text-[var(--ink)]">{title}</span>
                      <ArrowRight className="h-4 w-4 shrink-0 text-[var(--muted)] transition-transform group-hover:translate-x-0.5 group-hover:text-[var(--accent)]" aria-hidden="true" />
                    </span>
                    <span className="mt-1 block text-sm leading-6 text-[var(--muted)]">{copy}</span>
                    <span className="sr-only">{linkLabel}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <nav aria-label="Driver licence photo by state" className="mt-6 flex flex-wrap items-center gap-2">
            <span className="mr-2 text-sm text-[var(--muted)]">Driver licence by state</span>
            {stateLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="inline-flex h-9 min-w-12 items-center justify-center rounded-lg bg-white px-3 font-mono text-sm text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <nav aria-label="Passport photo for other countries" className="mt-3 flex flex-wrap items-center gap-2">
            <span className="mr-2 text-sm text-[var(--muted)]">Other countries</span>
            {countryLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="inline-flex h-9 min-w-12 items-center justify-center rounded-lg bg-white px-3 font-mono text-sm text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </section>

      <section id="how" className="scroll-mt-20 border-y border-[var(--line)] bg-white py-14 sm:py-20">
        <div className="shell">
          <h2 className="max-w-2xl text-3xl font-semibold tracking-[-0.025em] text-[var(--ink)] sm:text-4xl">
            Three steps, no studio queue
          </h2>
          <ol className="mt-10 grid gap-8 md:grid-cols-3 md:gap-10">
            {[
              { title: "Pick country and photo", copy: "A clear, front-on photo against a plain light wall. JPG, PNG and HEIC from your phone all work." },
              { title: "We check it", copy: "Face, crop, head height, eye line, background and file size are measured against the live spec." },
              { title: "Download", copy: "Save the digital JPEG for online forms, or a 4 × 6 sheet with copies to print." },
            ].map(({ title, copy }, index) => (
              <li key={title} className="border-t-2 border-[var(--ink)] pt-4">
                <span className="font-mono text-sm text-[var(--muted)] tabular-nums">0{index + 1}</span>
                <h3 className="mt-2 text-lg font-semibold text-[var(--ink)]">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{copy}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="specs" className="scroll-mt-20 py-14 sm:py-20">
        <div className="shell">
          <div className="max-w-3xl">
            <h2 className="text-3xl font-semibold tracking-[-0.025em] text-[var(--ink)] sm:text-4xl">
              The Australian spec, pulled live
            </h2>
            <p className="mt-3 text-base leading-7 text-[var(--muted)]">
              The engine uses this configuration for every Australian photo. You can check it here
              before you choose one.
            </p>
          </div>
          <div className="mt-8">
            <DocumentSpecCard spec={spec} variant="card" />
          </div>
        </div>
      </section>

      <section className="bg-[#0B1D3A] py-14 text-[#F8F7F3] sm:py-20">
        <div className="shell grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <div>
            <h2 className="max-w-md text-3xl font-semibold tracking-[-0.025em] sm:text-4xl">
              We show the checks, not a made-up score
            </h2>
            <p className="mt-4 max-w-md text-base leading-7 text-[#C5CEDC]">
              No fake reviews or acceptance percentages. Every result shows what was measured and
              where the limits of that check are.
            </p>
          </div>
          <dl className="grid gap-x-10 sm:grid-cols-2">
            {[
              { Icon: ScanFace, title: "Measured output", copy: "Size, head height, eye line, top margin, background and file details come from the processing result." },
              { Icon: ShieldCheck, title: "Private by design", copy: "No account and no photo library. The API key stays on our server." },
              { Icon: CreditCard, title: "No subscription", copy: "No account or subscription. The price is shown on the preview page." },
              { Icon: Download, title: "Honest limits", copy: "Expression, likeness, recency and print quality are yours to check. Government rules can change." },
            ].map(({ Icon, title, copy }) => (
              <div key={title} className="border-t border-white/10 py-5">
                <dt className="flex items-center gap-2 text-base font-semibold">
                  <Icon className="h-4 w-4 text-[#F2C14E]" aria-hidden="true" />
                  {title}
                </dt>
                <dd className="mt-2 text-sm leading-6 text-[#AEB8C8]">{copy}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <FAQ
        faqs={homeFaqs}
        variant="cards"
        heading="The short answers before you upload"
        intro="General questions about the tool, the data flow and the limits of an online photo check."
      />

      <section className="pb-16 sm:pb-24">
        <div className="shell">
          <div className="flex flex-col items-start gap-6 rounded-2xl bg-[#0B1D3A] px-6 py-10 text-[#F8F7F3] sm:flex-row sm:items-center sm:justify-between sm:px-10">
            <div>
              <h2 className="text-2xl font-semibold tracking-[-0.02em] sm:text-3xl">
                Make your Australian passport photo online
              </h2>
              <p className="mt-2 text-base text-[#C5CEDC]">One portrait, under a minute, ready to download</p>
            </div>
            <a href="#photo-tool" className="btn-gold w-full shrink-0 sm:w-auto">
              Make my photo
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </section>

      <JsonLd
        data={[
          {
            "@type": "WebApplication",
            "@id": `${siteUrl}/#webapp`,
            name: "Passport Photo AU",
            url: siteUrl,
            description:
              "Online passport, visa and ID photo maker and checker for Australia and 60+ countries, using a live Countries API specification.",
            applicationCategory: "MultimediaApplication",
            operatingSystem: "Web browser",
            inLanguage: "en-AU",
            publisher: { "@id": `${siteUrl}/#organization` },
          },
          {
            "@type": "FAQPage",
            "@id": `${siteUrl}/#faq`,
            mainEntity: homeFaqs.map((faq) => ({
              "@type": "Question",
              name: faq.question,
              acceptedAnswer: { "@type": "Answer", text: faq.answer },
            })),
          },
        ]}
      />
    </div>
  );
}