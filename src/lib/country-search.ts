import type { CountryOption } from "@/lib/photo-types";

const normalise = (text: string) =>
  text.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().trim();

/** Countries whose name contains the query (accents and case ignored) or whose code equals it; name-prefix matches first. */
export function filterCountries(countries: CountryOption[], query: string): CountryOption[] {
  const q = normalise(query);
  if (!q) return countries;
  const starts: CountryOption[] = [];
  const contains: CountryOption[] = [];
  for (const country of countries) {
    const name = normalise(country.name);
    if (name.startsWith(q) || normalise(country.code) === q) starts.push(country);
    else if (name.includes(q)) contains.push(country);
  }
  return [...starts, ...contains];
}
