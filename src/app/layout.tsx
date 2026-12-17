import type { Metadata, Viewport } from "next";
import { Instrument_Serif, Manrope } from "next/font/google";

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

const instrument = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  style: "normal",
  variable: "--font-instrument",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Passport Photo AU — Australian Passport, Visa & ID Photos",
    template: "%s | Passport Photo AU",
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
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_AU",
    url: siteUrl,
    siteName: site.name,
    title: "Passport Photo AU — Australian Passport, Visa & ID Photos",
    description: site.description,
    images: [
      {
        url: absoluteUrl("/og?title=Australian%20passport%20photos%2C%20made%20to%20spec&kicker=Passport%20Photo%20AU"),
        width: 1200,
        height: 630,
        alt: "Passport Photo AU — Australian passport photo tool",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Passport Photo AU — Australian Passport, Visa & ID Photos",
    description: site.description,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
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
  themeColor: "#0B2E25",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-AU"
      className={`${manrope.variable} ${instrument.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#F4EFE3] text-[#14261F]">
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
      </body>
    </html>
  );
}
