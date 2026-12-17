import type { CSSProperties } from "react";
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

import { DocumentSpecCard } from "@/components/DocumentSpecCard";
import { FAQ } from "@/components/FAQ";
import { JsonLd } from "@/components/seo/JsonLd";
import { LazyPhotoStudio } from "@/components/tool/LazyPhotoStudio";
import type { FaqItem } from "@/content/types";
import type { AuPhotoSpec, CountryOption } from "@/lib/photo-types";
import { siteUrl } from "@/lib/site";
import { resolveSpecText } from "@/lib/spec-format";

const homeFaqs: FaqItem[] = [
  {
    question: "Is Passport Photo AU free to use?",
    answer:
      "Yes. Upload, process and download are free during launch, with no account and no watermark. The site uses the live Australian configuration from the Countries API.",
  },
  {
    question: "Will my Australian passport photo be accepted?",
    answer:
      "We check the measurable properties the engine reports, but the Australian Passport Office makes the final decision. Follow the official photo, editing, expression and print rules. We flag background correction because it matters for a passport.",
  },
  {
    question: "Can I use the tool for a child or baby passport photo?",
    answer:
      "Yes. Use a clear, front-facing photo with the whole face visible, a plain light background and no other person in the frame. For children under three, the Passport Office accepts an open mouth.",
  },
  {
    question: "Do you store my photos?",
    answer:
      "We do not keep an account, photo library or database of uploads. The photo is processed server-side by our provider, which may store the original and result for download. Read the privacy policy for the full retention position.",
  },
  {
    question: "Can I print the photo at home?",
    answer:
      "The result includes a 4 × 6 sheet with four copies. That is useful for forms that accept an ordinary photo print. Australian passport printed photos must use dye-sublimation on heavy glossy paper, so use a professional printer for those.",
  },
];

const homeTheme = {
  "--paper": "#F4EFE3",
  "--ink": "#10251E",
  "--accent": "#0F5D46",
  "--accent-2": "#D7F171",
  "--on-accent": "#FFFFFF",
} as CSSProperties;

const documentCards = [
  {
    title: "Passport",
    copy: "The core AU passport tool, plus the checker, phone flow and 4 × 6 sheet.",
    href: "/australian-passport-photo",
    linkLabel: "Australian passport photo",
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
    <section className="bg-[#0B2E25] text-[#F5F0E3]">
      <div className="shell grid gap-8 py-8 sm:py-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:items-center lg:gap-16 lg:py-16">
        <div>
          <h1 className="max-w-xl text-[2.25rem] font-semibold leading-[1.05] tracking-[-0.03em] text-[#F7F1E5] sm:text-5xl lg:text-[3.5rem]">
            Australian passport photos, made to spec
          </h1>
          <p className="mt-4 max-w-lg text-base leading-7 text-white/70">
            Choose one clear portrait. The photo engine crops it, checks the face and background,
            and gives you a JPEG and a 4 × 6 print sheet in under a minute.
          </p>
          <dl className="mt-6 hidden max-w-md grid-cols-3 gap-4 border-t border-white/10 pt-4 sm:grid">
            {[
              ["Print size", resolveSpecText("{size}", spec)],
              ["Pixels", resolveSpecText("{pixels}", spec)],
              ["Background", resolveSpecText("{background}", spec)],
            ].map(([label, value]) => (
              <div key={label}>
                <dt className="text-xs text-white/50">{label}</dt>
                <dd className="mt-1 font-mono text-sm text-white tabular-nums">{value}</dd>
              </div>
            ))}
          </dl>
          <a
            href="#documents"
            className="mt-6 hidden text-sm font-medium text-white/80 underline decoration-white/30 underline-offset-4 hover:text-white lg:inline-block"
          >
            Find the page for your document
          </a>
        </div>

        <LazyPhotoStudio
          spec={spec}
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
    <div className="site-page" style={homeTheme}>
      <HomeHero spec={spec} countries={countries} />

      <section aria-label="Service facts" className="border-b border-[var(--line)] bg-white/55">
        <div className="shell grid gap-0 divide-y divide-[var(--line)] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {[
            ["30", "document-specific photo pages", "From passports and visas to state licences and cards."],
            ["Live", "specification from the API", "Size, pixels, head height, eye line, DPI and background."],
            ["Zero", "accounts or photo library", "Nothing is uploaded until you choose a photo, and the result downloads through this site."],
          ].map(([value, label, copy]) => (
            <div key={label} className="px-1 py-6 sm:px-6">
              <p className="text-3xl font-semibold tracking-[-0.025em] text-[var(--ink)]">
                {value}
              </p>
              <p className="mt-1 text-xs font-semibold text-[var(--accent)]">
                {label}
              </p>
              <p className="mt-2 text-xs leading-5 text-[var(--muted)]">{copy}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="specs" className="py-16 sm:py-20">
        <div className="shell">
          <div className="max-w-3xl">
            <p className="eyebrow">The live spec</p>
            <h2 className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-[var(--ink)] sm:text-4xl">
              One Australian spec. Pulled live from the API.
            </h2>
            <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
              The Countries API supplies the Australian configuration. The photo engine uses it
              for every upload, and you can see it here before you choose a photo.
            </p>
          </div>
          <div className="mt-7">
            <DocumentSpecCard spec={spec} variant="card" />
          </div>
        </div>
      </section>

      <section id="documents" className="scroll-mt-24 py-16 sm:py-20">
        <div className="shell">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="eyebrow">Find your document</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-[var(--ink)] sm:text-4xl">
                Start with the form in front of you
              </h2>
              <p className="mt-3 text-sm leading-6 text-[var(--muted)]">
                Each page has a different document angle, design and caveat list. The photo tool
                is the same live engine underneath.
              </p>
            </div>
            <Link href="/photo-requirements" className="btn-secondary w-fit">
              Read the photo rules
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {documentCards.map(({ title, copy, href, linkLabel, Icon }) => (
              <div key={title} className="flex flex-col rounded-[1.4rem] border border-[var(--line)] bg-white/75 p-5">
                <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[var(--soft)] text-[var(--accent)]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h3 className="mt-4 text-lg font-semibold text-[var(--ink)]">{title}</h3>
                <p className="mt-2 flex-1 text-sm leading-6 text-[var(--muted)]">{copy}</p>
                <Link href={href} className="text-link mt-4 inline-flex items-center gap-1.5 text-sm">
                  {linkLabel}
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-2 rounded-2xl border border-[var(--line)] bg-white/55 px-4 py-3">
            <span className="mr-1 text-[11px] font-semibold text-[var(--muted)]">
              Driver licence by state
            </span>
            {stateLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="rounded-full border border-[var(--line)] bg-white px-3 py-1.5 text-xs font-bold text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section id="how" className="scroll-mt-24 py-16 sm:py-20">
        <div className="shell">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
            <div>
              <p className="eyebrow">How it works</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-[-0.025em] text-[var(--ink)] sm:text-4xl">
                Upload, check, download. No studio queue.
              </h2>
              <p className="mt-4 max-w-md text-sm leading-7 text-[var(--muted)]">
                The product flow is deliberately short. There are no design settings to learn,
                and the engine reports the measurements it used.
              </p>
            </div>
            <ol className="grid gap-3 md:grid-cols-3">
              {[
                { Icon: ScanFace, title: "Choose a portrait", copy: "A clear, front-on photo against a plain light background. JPG, PNG and HEIC are accepted." },
                { Icon: ShieldCheck, title: "Let the engine check", copy: "Face, crop, background, size and file limits are measured against the live AU spec." },
                { Icon: Download, title: "Save the JPEG", copy: "Download the digital file and, if needed, a 4 × 6 sheet with four copies." },
              ].map(({ Icon, title, copy }, index) => (
                <li key={title} className="rounded-[1.4rem] border border-[var(--line)] bg-white/75 p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--accent)] text-[var(--on-accent)]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="ml-auto font-mono text-[11px] font-bold text-[var(--muted)]">0{index + 1}</span>
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-[var(--ink)]">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{copy}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="bg-[var(--ink)] py-16 text-[var(--paper)] sm:py-20">
        <div className="shell">
          <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
            <div>
              <p className="text-[11px] font-semibold text-[var(--accent-2)]">
                Why this one is different
              </p>
              <h2 className="mt-3 max-w-lg text-3xl font-semibold tracking-[-0.025em] sm:text-4xl">
                We show the checks, not a made-up score.
              </h2>
              <p className="mt-4 max-w-md text-sm leading-7 text-white/65">
                There are no fake reviews or acceptance percentages. Instead, every result shows
                what the engine measured and where the limits of that check are.
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                { Icon: ScanFace, title: "Measured output", copy: "Size, head height, eye line, top margin, background and file fields come from the processing result." },
                { Icon: ShieldCheck, title: "Server-side key", copy: "The photo API key is read only in a route handler. It is never sent to the browser." },
                { Icon: CreditCard, title: "No account or paywall", copy: "No sign-up, no subscription, no watermark. Downloads are immediate." },
                { Icon: ArrowUpRight, title: "Honest limits", copy: "Expression, likeness, recency and print quality are manual checks. Government rules can change." },
              ].map(({ Icon, title, copy }) => (
                <div key={title} className="rounded-2xl border border-white/15 bg-white/5 p-5">
                  <Icon className="h-5 w-5 text-[var(--accent-2)]" aria-hidden="true" />
                  <h3 className="mt-3 text-sm font-semibold">{title}</h3>
                  <p className="mt-2 text-xs leading-5 text-white/60">{copy}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FAQ
        faqs={homeFaqs}
        variant="cards"
        heading="The short answers before you upload"
        intro="General questions about the tool, the data flow and the limits of an online photo check."
      />

      <section className="py-16 sm:py-20">
        <div className="shell">
          <div className="relative overflow-hidden rounded-[2.25rem] bg-[var(--accent)] px-6 py-12 text-[var(--on-accent)] sm:px-10 sm:py-16">
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-[radial-gradient(circle_at_80%_10%,rgba(255,255,255,0.14),transparent_34%)]"
            />
            <div className="relative grid items-center gap-8 lg:grid-cols-[1.2fr_0.8fr]">
              <div>
                <p className="text-[11px] font-semibold text-white/70">
                  No account. No watermark.
                </p>
                <h2 className="mt-3 max-w-2xl text-4xl font-semibold tracking-[-0.03em] sm:text-5xl">
                  Get the photo, then get on with the application.
                </h2>
                <p className="mt-4 max-w-xl text-sm leading-7 text-white/75">
                  Upload a clear portrait, review the live checks and download the file your
                  form asks for.
                </p>
              </div>
              <div className="rounded-2xl border border-white/20 bg-white/10 p-5 backdrop-blur-sm">
                <a href="#photo-tool" className="btn-light w-full">
                  Make my photo
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <Link
                  href="/how-it-works"
                  className="mt-3 block text-center text-xs font-bold text-white/80 underline decoration-white/30 underline-offset-4 hover:text-white"
                >
                  How the tool works
                </Link>
              </div>
            </div>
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
              "Australian passport, visa and ID photo tool using a live Countries API specification.",
            applicationCategory: "MultimediaApplication",
            operatingSystem: "Web browser",
            inLanguage: "en-AU",
            isAccessibleForFree: true,
            offers: { "@type": "Offer", price: "0", priceCurrency: "AUD" },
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
