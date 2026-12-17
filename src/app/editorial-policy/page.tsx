import type { Metadata } from "next";
import Link from "next/link";

import { TrustPageShell } from "@/components/TrustPageShell";
import { business, site } from "@/lib/site";
import { trustMetadata } from "@/lib/trust-seo";

export const metadata: Metadata = trustMetadata({
  title: "Editorial & accuracy policy",
  description:
    "How Passport Photo AU sources, labels and corrects content. Our source hierarchy, separation of API values from official rules and commitment against fake reviews.",
  path: "/editorial-policy",
  kicker: "Editorial & accuracy policy",
});

export default function EditorialPolicyPage() {
  return (
    <TrustPageShell
      current="/editorial-policy"
      title="Editorial & Accuracy Policy"
      intro="How we decide what goes on a page, how we distinguish an API measurement from an official rule, and how to get a correction published."
    >
      <h2>Who is responsible</h2>
      <p>
        {site.name} is published by {business.legalEntity}. The site owner is responsible for
        final review and publication. We do not invent individual author biographies,
        qualifications, customer testimonials or review scores to make the site look more
        established.
      </p>

      <h2>Source hierarchy</h2>
      <p>Where sources conflict, we use this order and show the difference rather than hide it:</p>
      <ol>
        <li>
          <strong>Current official guidance</strong> from the agency that issues the document
          or accepts the photo, linked on the page.
        </li>
        <li>
          <strong>The live Countries API configuration</strong>, which tells the photo engine
          what size, background and face values it is using.
        </li>
        <li>
          <strong>Processing results</strong> returned by the photo engine, including the flags
          for background correction and file measurements.
        </li>
        <li>
          <strong>Practical guidance</strong> written for this site, clearly framed as
          practical guidance rather than an official rule.
        </li>
      </ol>

      <h2>Separating the three claims</h2>
      <p>
        A landing page can contain three different kinds of statement, and we try to label
        them:
      </p>
      <ul>
        <li>“Official rule” means it is drawn from a linked government source.</li>
        <li>“Engine result” means it is the value the photo service returned for that upload.</li>
        <li>“Practical guidance” means it is our suggestion for taking a better photo.</li>
      </ul>
      <p>
        Where the engine and an official rule diverge, we say so. The clearest example is
        background editing: the engine can auto-correct a background, while the Australian
        Passport Office says backgrounds must not be removed or replaced. The{" "}
        <Link href="/photo-requirements">photo requirements page</Link> spells this out.
      </p>

      <h2>Numbers and specifications</h2>
      <p>
        The size, pixel, DPI, background, head-height, eye-line and file values in the live
        specification panel are fetched from the Countries API at render time. They are not
        maintained as a separate hard-coded table. Metadata may repeat a value for search
        snippets; when a page is rendered, token-driven values are resolved from the same API
        configuration. Official ranges are quoted with their source and their date.
      </p>

      <h2>Automation</h2>
      <p>
        We use automated and AI-assisted tools in the production workflow for drafting,
        structuring and code. The site owner is responsible for reviewing and publishing what
        appears under this brand, and for checking that linked official sources still say
        what the page claims. Automation is not used to invent official sources, statistics,
        reviews, staff or customer quotes.
      </p>

      <h2>What we do not publish</h2>
      <ul>
        <li>Guaranteed visa, passport or licence outcomes.</li>
        <li>Made-up acceptance rates, customer numbers, star ratings or testimonials.</li>
        <li>Legal, migration or identity-verification advice.</li>
        <li>Any suggestion that this site is a government service.</li>
        <li>Photo-editing advice that would make an image false or unacceptable.</li>
      </ul>

      <h2>Review and corrections</h2>
      <p>
        High-risk pages are reviewed when the linked official guidance changes or when the
        Countries API configuration changes. If you find an error, email{" "}
        <a href={`mailto:${business.email}?subject=Correction%20request`}>{business.email}</a>{" "}
        with the page URL and the official source that supports the correction. We aim to
        verify and, where appropriate, correct errors within five business days. The
        “last updated” date at the top of the page changes when we revise the page.
      </p>

      <h2>Independence</h2>
      <p>
        We are not the Australian Government, the Australian Passport Office, the Department
        of Home Affairs, any state road authority or any card issuer. We do not claim to speak
        for them. See the <Link href="/about">about page</Link> for the business details and{" "}
        <Link href="/contact">contact page</Link> for how to reach us.
      </p>
    </TrustPageShell>
  );
}
