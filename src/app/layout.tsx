import type { Metadata, Viewport } from "next";
import { Manrope } from "next/font/google";
import Script from "next/script";

import "./globals.css";
import { JsonLd } from "@/components/seo/JsonLd";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { organizationSchema, websiteSchema } from "@/lib/schema";
import { absoluteUrl, site, siteUrl } from "@/lib/site";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "AusiPix — Australian Passport, Visa & ID Photos",
    template: "%s | AusiPix",
  },
  description: site.description,
  applicationName: site.name,
  category: "photography",
  authors: [{ name: site.name, url: siteUrl }],
  creator: site.name,
  publisher: site.name,
  keywords: [
    "Australian passport photo",
    "passport photo Australia",
    "Australian visa photo",
    "Australian citizenship photo",
    "Australian passport photo checker",
  ],
  openGraph: {
    type: "website",
    locale: "en_AU",
    url: siteUrl,
    siteName: site.name,
    title: "AusiPix — Australian Passport, Visa & ID Photos",
    description: site.description,
    images: [
      {
        url: absoluteUrl("/og?title=Australian%20passport%20photos%2C%20made%20to%20spec&kicker=Passport%20Photo%20AU"),
        width: 1200,
        height: 630,
        alt: "AusiPix — Australian passport photo tool",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AusiPix — Australian Passport, Visa & ID Photos",
    description: site.description,
  },
  formatDetection: {
    telephone: false,
    address: false,
    email: false,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0B1D3A",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-AU"
      className={`${manrope.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-white text-[#111B2E]">
        <a href="#main-content" className="skip-link">
          Skip to content
        </a>
        <div className="flex min-h-screen flex-col">
          <Header />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
        </div>
        <JsonLd data={[organizationSchema(), websiteSchema()]} />
        <Script id="ms-clarity" strategy="afterInteractive">
          {`(function(c,l,a,r,i,t,y){
    c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
    t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
    y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
})(window, document, "clarity", "script", "zuu3vcb4os");`}
        </Script>
      </body>
    </html>
  );
}
