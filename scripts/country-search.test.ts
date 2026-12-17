import assert from "node:assert/strict";

import { filterCountries } from "../src/lib/country-search";

const countries = [
  { code: "AU", name: "Australia" },
  { code: "AT", name: "Austria" },
  { code: "GB", name: "United Kingdom" },
  { code: "US", name: "United States" },
  { code: "CI", name: "Côte d'Ivoire" },
];
const names = (query: string) => filterCountries(countries, query).map((c) => c.name);

assert.deepEqual(names(""), countries.map((c) => c.name));
assert.deepEqual(names("aus"), ["Australia", "Austria"]);
assert.deepEqual(names("STATES"), ["United States"]);
assert.deepEqual(names("gb"), ["United Kingdom"]); // exact code match
assert.deepEqual(names("cote"), ["Côte d'Ivoire"]); // accents ignored
assert.deepEqual(names("ia"), ["Australia", "Austria"]); // mid-word match
assert.deepEqual(names("u"), ["United Kingdom", "United States", "Australia", "Austria"]); // prefix before contains
assert.deepEqual(names("zz"), []);
console.log("country-search: ok");
