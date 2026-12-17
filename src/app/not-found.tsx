import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { LazyPhotoStudio } from "@/components/tool/LazyPhotoStudio";
import { getCountries } from "@/lib/photo-api";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

const popular = [
  { href: "/australian-passport-photo-checker", label: "AU passport photo checker" },
  { href: "/australia-visa-photo", label: "Australian visa photo" },
  { href: "/australian-citizenship-photo", label: "Citizenship photo" },
  { href: "/nsw-driver-licence-photo", label: "NSW driver licence photo" },
  { href: "/baby-passport-photo-australia", label: "Baby passport photo" },
  { href: "/passport-photo-checker", label: "Passport photo checker (any country)" },
];

export default async function NotFound() {
  const countries = await getCountries();

  return (
    <div className="site-page">
      <section className="shell grid gap-10 py-14 sm:py-20 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-start">
        <div>
          <p className="eyebrow">404 · Page not found</p>
          <h1 className="mt-4 text-4xl font-semibold tracking-[-0.03em] text-[var(--ink)] sm:text-5xl">
            This page doesn&apos;t exist, but the photo tool does.
          </h1>
          <p className="mt-4 max-w-md text-base leading-7 text-[var(--muted)]">
            Upload your photo here and we&apos;ll crop and check it, the same as on the home page.
            Or pick your document below.
          </p>

          <nav aria-label="Popular pages" className="mt-8">
            <p className="text-sm font-semibold text-[var(--ink)]">Popular pages</p>
            <ul className="mt-3 divide-y divide-[var(--line)] border-y border-[var(--line)]">
              {popular.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="flex items-center justify-between py-3 text-sm text-[var(--ink)] hover:text-[var(--accent)]"
                  >
                    {link.label}
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm">
            <Link href="/" className="font-semibold text-[var(--accent)] underline underline-offset-4">
              Home
            </Link>
            <Link href="/photo-requirements" className="font-semibold text-[var(--accent)] underline underline-offset-4">
              Photo requirements
            </Link>
            <Link href="/faq" className="font-semibold text-[var(--accent)] underline underline-offset-4">
              FAQ
            </Link>
            <Link href="/contact" className="font-semibold text-[var(--accent)] underline underline-offset-4">
              Contact
            </Link>
          </div>
        </div>

        <LazyPhotoStudio
          countries={countries}
          uploaderHeading="Make your photo"
          uploaderSubheading="Pick your country, then choose a front-facing photo against a plain wall"
          variant="card"
        />
      </section>
    </div>
  );
}
