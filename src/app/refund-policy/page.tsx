import type { Metadata } from "next";
import Link from "next/link";

import { TrustPageShell } from "@/components/TrustPageShell";
import { business } from "@/lib/site";
import { trustMetadata } from "@/lib/trust-seo";

export const metadata: Metadata = trustMetadata({
  title: "Refund policy",
  description:
    "Passport Photo AU is currently free, so there is no purchase to refund. Read the refund position, the technical-error promise and Australian Consumer Law rights.",
  path: "/refund-policy",
  kicker: "Refund policy",
});

export default function RefundPolicyPage() {
  return (
    <TrustPageShell
      current="/refund-policy"
      title="Refund Policy"
      intro="The photo tool is free right now. This policy explains the refund position today and how a future paid feature would be handled."
    >
      <h2>Current position</h2>
      <p>
        Passport Photo AU does not currently charge for its photo tool. You can upload,
        process and download the digital JPEG and 4 × 6 print sheet without payment or an
        account. Because no payment is collected, there is no purchase to refund.
      </p>

      <h2>Technical errors</h2>
      <p>
        If a technical fault on our side produces the wrong file format, a corrupt download or
        a broken print sheet, we will reprocess the photo or regenerate the sheet free. Email{" "}
        <a href={`mailto:${business.email}`}>{business.email}</a> with the result ID and a
        short description of the problem. This promise does not cover a rejection that comes
        from the photo itself, such as editing, expression, print quality or an incorrect
        document choice.
      </p>

      <h2>If paid features are introduced</h2>
      <p>
        If we introduce a paid feature, prices will be displayed in Australian dollars (AUD)
        with applicable GST. The checkout will state the price and the feature before you pay.
        The following will apply unless the checkout says otherwise:
      </p>
      <ul>
        <li>A failed or substantially incorrect download will be reprocessed or refunded.</li>
        <li>Duplicate charges caused by a technical fault will be refunded.</li>
        <li>A change of mind after a successful download may not be refundable because the digital file has already been delivered.</li>
        <li>Nothing in this policy limits rights you have under the Australian Consumer Law.</li>
      </ul>

      <h2>How to ask</h2>
      <p>
        Email{" "}
        <a href={`mailto:${business.email}?subject=Refund%20or%20technical%20issue`}>
          {business.email}
        </a>{" "}
        with the subject “Refund or technical issue”. Include the date, the result ID (if you
        have it) and what went wrong. We aim to respond within two business days.
      </p>

      <h2>Related policies</h2>
      <p>
        See the <Link href="/terms-of-service">terms of service</Link> for the service terms and
        the <Link href="/privacy-policy">privacy policy</Link> for how photos and result links
        are handled.
      </p>
    </TrustPageShell>
  );
}
