import type { Metadata } from "next";
import Link from "next/link";
import { ExternalLink } from "lucide-react";

import { TrustPageShell } from "@/components/TrustPageShell";
import { business, site } from "@/lib/site";
import { trustMetadata } from "@/lib/trust-seo";

export const metadata: Metadata = trustMetadata({
  title: "Privacy policy",
  description:
    "How Passport Photo AU handles your photo, preview, processing and result. Read the retention and deletion position, third-party processing and your privacy rights.",
  path: "/privacy-policy",
  kicker: "Privacy policy",
});

export default function PrivacyPolicyPage() {
  return (
    <TrustPageShell
      current="/privacy-policy"
      title="Privacy Policy"
      intro="What happens to your photo and the information around it — in plain English, including the parts of the process we do not control."
    >
      <p>
        This policy explains how {business.legalEntity} ({site.name}, “we”, “us” or “our”)
        handles personal information when you use this website. It applies to the photo you
        upload, the processed result, the technical data involved in serving the page, and any
        message you send us. We handle personal information consistently with the Privacy Act
        1988 (Cth) and the Australian Privacy Principles where they apply.
      </p>

      <h2>The short version</h2>
      <ul>
        <li>We do not have accounts, a photo gallery or a database of uploaded photos.</li>
        <li>
          Nothing is uploaded until you choose a photo. As soon as you choose one, it is sent
          to our server and on to the Passport Photo Checker processing API, together with the
          country you selected.
        </li>
        <li>
          The API uploads the original and the processed result to its Cloudinary-hosted
          storage so it can return a download link. We do not control that storage and the
          current API does not give us a deletion endpoint.
        </li>
        <li>We do not sell personal information and do not use your photo for advertising or AI training.</li>
      </ul>

      <h2>What we process</h2>
      <h3>The photo you choose</h3>
      <p>
        You select a JPG, PNG or HEIC image. Your browser displays a local preview, reads the
        image dimensions and may convert a HEIC file to JPEG. This preview work happens before
        any upload.
      </p>
      <p>
        When you choose a photo, the image is sent to our Next.js route handler.
        The route validates the file type and size, prepares it, and sends it to the
        Passport Photo Checker Process API with the Australian country code. The API performs
        face detection, background checking or correction, cropping and export. Our server
        then returns the result and its metrics to your browser.
      </p>

      <h3>Technical information</h3>
      <p>
        Like most websites, our hosting infrastructure processes standard request data such as
        your IP address, browser user agent, requested URL, timestamp and response status. This
        is used for delivery, security and troubleshooting. We do not intentionally log image
        content or use photo filenames as analytics.
      </p>

      <h3>Messages you send us</h3>
      <p>
        If you email us, we receive your email address, the message and any attachments. We use
        that information to respond and keep it only for as long as needed for that purpose or
        as required by law. Please do not send identity documents or a full photo unless we ask.
      </p>

      <h2>Photo retention and deletion</h2>
      <p>
        This is the part that matters most, so here it is without vague “trust us” language.
      </p>
      <div className="mt-4 overflow-x-auto">
        <table className="w-full min-w-[38rem] border-collapse text-left text-xs leading-5">
          <thead>
            <tr className="border-b border-[#111B2E]/15 text-[11px] text-[#5B6475]">
              <th className="py-2 pr-4 font-semibold">Where</th>
              <th className="py-2 pr-4 font-semibold">What happens</th>
              <th className="py-2 font-semibold">How long</th>
            </tr>
          </thead>
          <tbody className="align-top text-[#3E4757]">
            <tr className="border-b border-[#111B2E]/10">
              <td className="py-3 pr-4 font-bold text-[#111B2E]">Your browser</td>
              <td className="py-3 pr-4">Local preview using an object URL. The photo is uploaded for processing as soon as you choose it.</td>
              <td className="py-3">Until you replace or clear it, or close the tab. The tool revokes the local URL when you start over or leave.</td>
            </tr>
            <tr className="border-b border-[#111B2E]/10">
              <td className="py-3 pr-4 font-bold text-[#111B2E]">Our application</td>
              <td className="py-3 pr-4">Holds the image in memory for the processing request and for a download or print-sheet request. Saves a record of each result in our database (its result ID, Cloudinary links, size, country and measured checks, but not the image) so your preview link keeps working.</td>
              <td className="py-3">The image: the life of that server request, never written to disk. The result record: until you ask us to delete it.</td>
            </tr>
            <tr className="border-b border-[#111B2E]/10">
              <td className="py-3 pr-4 font-bold text-[#111B2E]">Processing API and Cloudinary</td>
              <td className="py-3 pr-4">Receives the original, processes it, and hosts the original and result so a download URL can be returned.</td>
              <td className="py-3">Set by the provider, not by us. We do not have a deletion API and cannot promise a timeframe.</td>
            </tr>
            <tr className="border-b border-[#111B2E]/10">
              <td className="py-3 pr-4 font-bold text-[#111B2E]">Hosting logs</td>
              <td className="py-3 pr-4">Standard request metadata for security, diagnostics and delivery.</td>
              <td className="py-3">Set by the hosting provider. These logs do not contain the photo.</td>
            </tr>
            <tr>
              <td className="py-3 pr-4 font-bold text-[#111B2E]">Support email</td>
              <td className="py-3 pr-4">Message contents and address you send.</td>
              <td className="py-3">Only as long as needed to handle the request, unless a longer period is required by law.</td>
            </tr>
          </tbody>
        </table>
      </div>
      <p className="mt-4">
        The practical consequence: if you need a guarantee that no third-party copy exists
        after processing, do not upload a photo to this service. We would rather be direct
        about that than imply a deletion guarantee we cannot enforce.
      </p>
      <p>
        Result links are hosted at unguessable addresses, but they are not protected by a login.
        Anyone with the link may be able to view the image. Do not share the result URL.
      </p>

      <h2>Deletion requests</h2>
      <p>
        We do not store the photo itself, but we can delete the record of your result from
        our database and forward a deletion request to the processing provider. Email{" "}
        <a href={`mailto:${business.email}?subject=Photo%20deletion%20request`}>
          {business.email}
        </a>{" "}
        with the subject “Photo deletion request” and include:
      </p>
      <ul>
        <li>The approximate date and time you processed the photo (including your time zone).</li>
        <li>The result ID shown under the download, if you have it.</li>
        <li>The answer you want us to send back to you.</li>
      </ul>
      <p>
        We will forward the request and tell you what the provider confirms. We cannot
        guarantee the provider&apos;s response time or outcome because that processing service
        is outside our control.
      </p>

      <h2>Third parties and overseas disclosure</h2>
      <p>
        Photo processing is performed by the Passport Photo Checker API, and image hosting is
        provided through Cloudinary. Our site is hosted on infrastructure that may process
        requests in Australia or overseas. These providers may process data outside Australia.
        By using the photo tool you acknowledge that disclosure is necessary to deliver the
        service. We do not sell personal information.
      </p>

      <h2>Security</h2>
      <p>
        The site is served over HTTPS. The photo API key is stored in server environment
        variables and is used only by a Next.js route handler; it is not embedded in the
        browser bundle. Uploads are checked by file signature, size and dimensions. No method is
        perfectly secure, and we cannot guarantee the security of the provider&apos;s systems.
      </p>

      <h2>Access, correction and complaints</h2>
      <p>
        You can ask us for access to the personal information we hold about you, ask us to
        correct it, or complain about how we handled it. Contact{" "}
        <a href={`mailto:${business.email}`}>{business.email}</a>. We may need to verify your
        request. If you are not satisfied with our response, you can contact the Office of the
        Australian Information Commissioner at{" "}
        <a href="https://www.oaic.gov.au" target="_blank" rel="noopener noreferrer">
          oaic.gov.au <ExternalLink className="inline h-3 w-3" aria-hidden="true" />
        </a>.
      </p>

      <h2>Children</h2>
      <p>
        The site is intended to be used by adults. A parent or guardian may upload a photo of a
        child for the purpose of preparing that child&apos;s application photo. We do not
        knowingly allow children to create accounts or use the service independently.
      </p>

      <h2>Cookies and analytics</h2>
      <p>
        Our application code does not set advertising or analytics cookies. Our hosting
        provider may process standard logs. See the{" "}
        <Link href="/cookie-policy">cookie policy</Link> for the detail.
      </p>

      <h2>Changes</h2>
      <p>
        We may update this policy as the service or the law changes. The “last updated” date at
        the top of the page will change when we do. If a change is significant, we will make
        that clear on this page.
      </p>

      <h2>Contact</h2>
      <p>
        {business.legalEntity}
        <br />
        ABN {business.abn}
        <br />
        {business.address}
        <br />
        <a href={`mailto:${business.email}`}>{business.email}</a>
      </p>
    </TrustPageShell>
  );
}
