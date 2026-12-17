/** One price per currency; the visitor's country (Cloudflare's CF-IPCountry header) picks it. */
export type Price = { amount: number; currency: "AUD" | "GBP" | "USD"; label: string };

const AUD: Price = { amount: 11.99, currency: "AUD", label: "A$11.99" };
const GBP: Price = { amount: 7.99, currency: "GBP", label: "£7.99" };
const USD: Price = { amount: 8.99, currency: "USD", label: "US$8.99" };

/** `country` is an ISO 3166 alpha-2 code; anything else (missing, "XX", Tor's "T1") gets USD. */
export function priceForCountry(country: string | null | undefined): Price {
  const code = country?.trim().toUpperCase();
  if (code === "AU") return AUD;
  if (code === "GB") return GBP;
  return USD;
}
