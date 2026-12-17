/**
 * Site-wide configuration.
 *
 * Business fields intentionally read from NEXT_PUBLIC_* environment variables so
 * the placeholder values below can be replaced without a code change.
 * Never add private API keys to this file.
 */
const normalizeUrl = (value: string) => value.replace(/\/+$/, "");

export const siteUrl = normalizeUrl(
  process.env.NEXT_PUBLIC_SITE_URL || "https://passport-photo.au",
);

export const site = {
  name: "Passport Photo AU",
  shortName: "Passport Photo AU",
  tagline: "Australian passport, visa and ID photos, made to standard.",
  description:
    "Make a compliant Australian passport, visa or ID photo online. Upload one clear portrait, let the AU photo engine crop and check it, then download a digital JPEG or a 4x6 print sheet.",
  locale: "en_AU",
  language: "en-AU",
  currency: "AUD",
  lastUpdated: "17 December 2026",
} as const;

/**
 * These are the business details shown in the footer and trust pages.
 * Replace every placeholder in .env.local before launch.
 */
export const business = {
  name: process.env.NEXT_PUBLIC_BUSINESS_NAME || "Passport Photo AU",
  legalEntity:
    process.env.NEXT_PUBLIC_LEGAL_ENTITY ||
    "Passport Photo AU Pty Ltd (add your legal entity)",
  abn: process.env.NEXT_PUBLIC_ABN || "00 000 000 000",
  address:
    process.env.NEXT_PUBLIC_BUSINESS_ADDRESS ||
    "Level 1, 00 Example Street, Sydney NSW 2000",
  email: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@your-domain.com.au",
  phone: process.env.NEXT_PUBLIC_BUSINESS_PHONE || "+61 2 0000 0000",
  hours:
    process.env.NEXT_PUBLIC_SUPPORT_HOURS ||
    "Monday–Friday, 9am–5pm Sydney time",
  postalAddress:
    process.env.NEXT_PUBLIC_POSTAL_ADDRESS ||
    "PO Box 000, Sydney NSW 2001",
  country: "Australia",
} as const;

export type NavLink = { href: string; label: string };
export type NavGroup = { label: string; links: NavLink[] };

export const navGroups: NavGroup[] = [
  {
    label: "Passport",
    links: [
      { href: "/australian-passport-photo", label: "Australian passport photo" },
      { href: "/australian-passport-photo-online", label: "AU passport photo online" },
      { href: "/australian-passport-photo-maker", label: "AU passport photo maker" },
      { href: "/australian-passport-photo-checker", label: "AU passport photo checker" },
      { href: "/australian-passport-photo-app", label: "Passport photo app" },
      { href: "/passport-photo-from-phone-australia", label: "Photo from your phone" },
      { href: "/australian-passport-photo-size", label: "Photo size & pixels" },
      { href: "/australian-passport-photo-template", label: "Photo template" },
      { href: "/passport-photo-print-4x6-australia", label: "4x6 print sheet" },
      { href: "/passport-photo-background-remover-australia", label: "Background remover" },
      { href: "/baby-passport-photo-australia", label: "Baby passport photo" },
      { href: "/newborn-passport-photo-australia", label: "Newborn passport photo" },
      { href: "/child-passport-photo-australia", label: "Child passport photo" },
    ],
  },
  {
    label: "Visa & citizenship",
    links: [
      { href: "/australia-visa-photo", label: "Australian visa photo" },
      { href: "/australia-visa-500-photo", label: "Subclass 500 student visa" },
      { href: "/australia-visa-600-photo", label: "Subclass 600 visitor visa" },
      { href: "/australia-visa-482-photo", label: "Subclass 482 Skills in Demand" },
      { href: "/australia-189-visa-photo", label: "Subclass 189 Skilled Independent" },
      { href: "/australian-citizenship-photo", label: "Citizenship photo" },
      { href: "/immicard-photo", label: "ImmiCard photo" },
    ],
  },
  {
    label: "Licence & cards",
    links: [
      { href: "/nsw-driver-licence-photo", label: "NSW driver licence" },
      { href: "/vic-driver-licence-photo", label: "VIC driver licence" },
      { href: "/qld-driver-licence-photo", label: "QLD driver licence" },
      { href: "/wa-driver-licence-photo", label: "WA driver licence" },
      { href: "/sa-driver-licence-photo", label: "SA driver licence" },
      { href: "/tas-driver-licence-photo", label: "TAS driver licence" },
      { href: "/act-driver-licence-photo", label: "ACT driver licence" },
      { href: "/nt-driver-licence-photo", label: "NT driver licence" },
      { href: "/proof-of-age-card-photo", label: "Proof of Age card" },
      { href: "/working-with-children-check-photo", label: "WWCC photo" },
    ],
  },
  {
    label: "Other countries",
    links: [
      { href: "/passport-photo-checker", label: "Passport photo checker (any country)" },
      { href: "/icao-standard-photograph", label: "ICAO standard photo" },
      { href: "/uk-passport-photo-requirements-tool", label: "UK passport photo" },
      { href: "/new-zealand-passport-photo-checker", label: "NZ passport photo checker" },
      { href: "/new-zealand-visa-photo-editor", label: "NZ visa photo" },
      { href: "/indian-passport-size-photograph", label: "Indian passport photo" },
      { href: "/sri-lanka-passport-photo-editor", label: "Sri Lankan passport photo" },
      { href: "/nepal-passport-photo-editor", label: "Nepali passport photo" },
    ],
  },
  {
    label: "Company",
    links: [
      { href: "/how-it-works", label: "How it works" },
      { href: "/photo-requirements", label: "Photo requirements" },
      { href: "/faq", label: "FAQ hub" },
      { href: "/editorial-policy", label: "Editorial & accuracy policy" },
      { href: "/about", label: "About us" },
      { href: "/contact", label: "Contact" },
    ],
  },
];

export const legalLinks: NavLink[] = [
  { href: "/privacy-policy", label: "Privacy policy" },
  { href: "/terms-of-service", label: "Terms of service" },
  { href: "/refund-policy", label: "Refund policy" },
  { href: "/cookie-policy", label: "Cookie policy" },
];

export const trustPageLinks: NavLink[] = [
  { href: "/how-it-works", label: "How it works" },
  { href: "/photo-requirements", label: "Photo requirements & guarantee" },
  { href: "/editorial-policy", label: "Editorial & accuracy policy" },
  { href: "/faq", label: "FAQ hub" },
  { href: "/about", label: "About us" },
  { href: "/contact", label: "Contact" },
];

/** Build an absolute URL on the configured site origin. */
export function absoluteUrl(path = "/") {
  return `${siteUrl}${path.startsWith("/") ? path : `/${path}`}`;
}
