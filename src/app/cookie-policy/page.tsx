import type { Metadata } from "next";
import Link from "next/link";

import { TrustPageShell } from "@/components/TrustPageShell";
import { business } from "@/lib/site";
import { trustMetadata } from "@/lib/trust-seo";

export const metadata: Metadata = trustMetadata({
  title: "Cookie policy",
  description:
    "How AusiPix uses cookies and browser storage. Read what our application sets, what hosting and image delivery may see, and how to control cookies.",
  path: "/cookie-policy",
  kicker: "Cookie policy",
});

export default function CookiePolicyPage() {
  return (
    <TrustPageShell
      current="/cookie-policy"
      title="Cookie Policy"
      intro="A short policy for a deliberately small footprint: no advertising cookies, no analytics cookies and no cookie banner currently required."
    >
      <h2>What this site sets</h2>
      <p>
        Our application code does not set advertising, tracking or analytics cookies. We do not
        use a cookie banner because we do not currently load non-essential cookies. The photo
        tool uses browser memory and local object URLs for the preview, not cookies. It saves
        the country you pick in your browser&apos;s localStorage so the choice survives a
        reload; nothing else is stored and it is never sent to us.
      </p>

      <h2>Strictly necessary and hosting data</h2>
      <p>
        Our hosting provider may process standard request data, such as IP address, browser
        type, requested URL and timestamp, to deliver pages and protect the service. It may set
        strictly necessary security cookies at its discretion. These are not used by us for
        advertising or profiling.
      </p>

      <h2>Photo delivery</h2>
      <p>
        Processed photos and print sheets are delivered from Cloudinary. When your browser
        requests a result image, Cloudinary may receive standard request information such as
        your IP address and user agent. We do not receive or set an advertising cookie from
        that request.
      </p>

      <h2>No analytics or advertising</h2>
      <p>
        We do not currently use Google Analytics, Meta Pixel, session recording, heatmaps or
        any similar third-party measurement tool. If we add analytics in the future, we will
        update this policy and, where required, ask for consent before non-essential cookies
        are set.
      </p>

      <h2>Managing cookies</h2>
      <p>
        You can block or delete cookies through your browser settings. Because the photo tool
        does not depend on advertising or analytics cookies, blocking them should not stop the
        upload and download flow. If your browser blocks third-party images, the result preview
        may not load even though processing succeeded.
      </p>

      <h2>More information</h2>
      <p>
        See the <Link href="/privacy-policy">privacy policy</Link> for the full data-handling
        position. Questions can go to{" "}
        <a href={`mailto:${business.email}`}>{business.email}</a>.
      </p>
    </TrustPageShell>
  );
}
