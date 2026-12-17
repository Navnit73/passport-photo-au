import type { Metadata } from "next";
import Link from "next/link";

import { TrustPageShell } from "@/components/TrustPageShell";
import { business, site } from "@/lib/site";
import { trustMetadata } from "@/lib/trust-seo";

export const metadata: Metadata = trustMetadata({
  title: "Terms of service",
  description:
    "The terms governing use of Passport Photo AU: the photo-preparation service, user responsibilities, third-party processing, liability and Australian Consumer Law.",
  path: "/terms-of-service",
  kicker: "Terms of service",
});

export default function TermsPage() {
  return (
    <TrustPageShell
      current="/terms-of-service"
      title="Terms of Service"
      intro="The rules for using this website and its photo-preparation tools. They are written to be readable, not to hide the important points."
    >
      <p>
        These Terms of Service (“Terms”) govern your access to and use of {site.name} (the
        “Site”), operated by {business.legalEntity} (“we”, “us”, “our”). By using the Site or
        pressing the processing button, you agree to these Terms. If you do not agree, do not
        use the Site.
      </p>

      <h2>1. What the service is</h2>
      <p>
        The Site prepares photographs for Australian passport, visa, licence, card and related
        applications using a third-party photo processing API. It validates file type, sends
        the image to the API, displays checks returned by the engine, and offers a digital
        download and a 4 × 6 inch print sheet.
      </p>
      <p>
        The Site is independent. It is not the Australian Government, the Australian Passport
        Office, the Department of Home Affairs, Service NSW, VicRoads, any state road authority
        or any card issuer. The Site does not lodge an application, verify your identity,
        assess eligibility, provide migration or legal advice, or guarantee that a document
        will be issued.
      </p>

      <h2>2. Your responsibilities</h2>
      <ul>
        <li>You must be the person in the photo, or have the authority of the parent, guardian or applicant to upload it.</li>
        <li>You must not upload a photo of another person without their consent, or any unlawful, abusive or infringing content.</li>
        <li>You are responsible for checking the current official requirements for the document you are lodging.</li>
        <li>You are responsible for the accuracy of the application and for printing or uploading the file correctly.</li>
        <li>You must not attempt to disrupt, scrape, overload or reverse-engineer the Site or its API route.</li>
      </ul>

      <h2>3. Photo quality and acceptance</h2>
      <p>
        The engine reports measurable values such as size, head height, eye line, top margin,
        background status, file size and format. A successful result does not guarantee that
        an issuing authority will accept the photo. Expression, eyes, glasses, head coverings,
        image quality, recency, editing, identity and print method are separate checks that
        the Site cannot fully perform.
      </p>
      <p>
        Official guidance can change. Some documents require the photo to be captured in
        person, some prohibit background removal or retouching, and some have specific print
        or resolution requirements. We flag known limitations on the relevant pages, but the
        authority’s current instructions prevail.
      </p>

      <h2>4. Pricing and payment</h2>
      <p>
        The photo tool is currently free to use during launch. No payment is collected. If we
        introduce paid features, prices will be shown in Australian dollars (AUD) and
        applicable GST, and the relevant terms will be presented before purchase. The{" "}
        <Link href="/refund-policy">refund policy</Link> will apply to any paid feature.
      </p>

      <h2>5. Third-party processing</h2>
      <p>
        Processing is performed by the Passport Photo Checker API, with image hosting through
        Cloudinary. By using the tool you instruct us to send the image to that provider for
        processing and to provide the result. The provider’s availability, speed and storage
        practices are outside our control. See the{" "}
        <Link href="/privacy-policy">privacy policy</Link> for the retention and deletion
        position.
      </p>

      <h2>6. Downloads and acceptable use</h2>
      <p>
        We grant you a personal, non-exclusive, non-transferable permission to use a processed
        photo for your own application or another lawful purpose for which you have consent.
        You may print copies for that purpose. You may not resell the output as a template,
        use it to train a commercial model, or use the Site to process images for unlawful
        identity fraud.
      </p>

      <h2>7. Intellectual property</h2>
      <p>
        The Site design, text, code, brand and original graphics are owned by us or used with
        permission. Demo photos are licensed or provided for illustration and are not customer
        images. The image you upload remains yours; you grant us and our provider the limited
        right to process it to provide the service.
      </p>

      <h2>8. Availability and changes</h2>
      <p>
        We try to keep the Site available, but we do not promise uninterrupted access. We may
        change, suspend or withdraw a feature, update the specification or correct a page. The
        photo API may time out, rate-limit or reject an image. We may add or remove document
        pages as the underlying rules change.
      </p>

      <h2>9. Limitation of liability</h2>
      <p>
        To the maximum extent permitted by law, we are not liable for indirect, incidental,
        special or consequential loss, loss of profit, loss of opportunity, or loss caused by
        a government agency’s decision, a third-party API failure or your failure to follow
        the official requirements. Nothing in these Terms excludes or limits any consumer
        guarantee or right that cannot be excluded under the Australian Consumer Law, including
        the Competition and Consumer Act 2010 (Cth).
      </p>

      <h2>10. Indemnity</h2>
      <p>
        To the extent permitted by law, you indemnify us against claims, losses and reasonable
        costs arising from your unlawful use of the Site, your breach of these Terms, or your
        upload of an image without the necessary consent or rights.
      </p>

      <h2>11. Governing law</h2>
      <p>
        These Terms are governed by the laws of New South Wales, Australia. You and we submit
        to the non-exclusive jurisdiction of the courts of New South Wales.
      </p>

      <h2>12. Contact</h2>
      <p>
        {business.legalEntity}
        <br />
        ABN {business.abn}
        <br />
        {business.address}
        <br />
        <a href={`mailto:${business.email}`}>{business.email}</a>
        <br />
        {business.phone}
      </p>
    </TrustPageShell>
  );
}
