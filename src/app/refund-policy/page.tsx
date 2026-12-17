import type { Metadata } from "next";
import Link from "next/link";

import { TrustPageShell } from "@/components/TrustPageShell";
import { business } from "@/lib/site";
import { trustMetadata } from "@/lib/trust-seo";

export const metadata: Metadata = trustMetadata({
  title: "Refund policy",
  description:
    "How refunds work for Passport Photo AU photos: the technical-error promise, duplicate charges and your Australian Consumer Law rights.",
  path: "/refund-policy",
  kicker: "Refund policy",
});

export default function RefundPolicyPage() {
  return (
    <TrustPageShell
      current="/refund-policy"
      title="Refund Policy"
      intro="This policy explains when we reprocess a photo, when we refund, and the rights you keep under Australian Consumer Law."
    >
      <h2>Pricing</h2>
      <p>
        Passport Photo AU is a paid service. The price is shown on the preview page after your
        photo is processed, before you download, in Australian dollars (AUD), British pounds
        (GBP) or US dollars (USD) depending on the country we detect from your connection.
        There is no account or subscription.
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

      <h2>Refunds</h2>
      <p>The following applies unless the checkout says otherwise:</p>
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
