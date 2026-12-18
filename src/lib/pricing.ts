/** One price per currency; the visitor's country (Cloudflare's CF-IPCountry header) picks it. */
export type CurrencyCode = "AUD" | "GBP" | "USD";
export type Price = { amount: number; currency: CurrencyCode; label: string };

const PRICES: Record<CurrencyCode, Price> = {
  AUD: { amount: 11.99, currency: "AUD", label: "A$11.99" },
  GBP: { amount: 7.99, currency: "GBP", label: "£7.99" },
  USD: { amount: 8.99, currency: "USD", label: "US$8.99" },
};

const PREFIX: Record<CurrencyCode, string> = {
  AUD: "A$",
  GBP: "£",
  USD: "US$",
};

export function isSupportedCurrency(code: string | null | undefined): code is CurrencyCode {
  return code === "AUD" || code === "GBP" || code === "USD";
}

export function priceForCurrency(currency: CurrencyCode): Price {
  return PRICES[currency];
}

export function formatMoney(subunits: number, currency: CurrencyCode): string {
  return `${PREFIX[currency]}${(subunits / 100).toFixed(2)}`;
}

/** `country` is an ISO 3166 alpha-2 code; anything else (missing, "XX", Tor's "T1") gets USD. */
export function priceForCountry(country: string | null | undefined): Price {
  const code = country?.trim().toUpperCase();
  if (code === "AU") return PRICES.AUD;
  if (code === "GB") return PRICES.GBP;
  return PRICES.USD;
}
