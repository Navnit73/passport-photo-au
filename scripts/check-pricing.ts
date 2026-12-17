// Run: pnpm check:pricing
import assert from "node:assert/strict";

import { priceForCountry } from "@/lib/pricing";

assert.equal(priceForCountry("AU").label, "A$11.99");
assert.equal(priceForCountry("au ").label, "A$11.99");
assert.equal(priceForCountry("GB").label, "£7.99");
assert.equal(priceForCountry("US").label, "US$8.99");
assert.equal(priceForCountry("IN").currency, "USD");
assert.equal(priceForCountry("XX").currency, "USD");
assert.equal(priceForCountry(null).currency, "USD");

console.log("ok: pricing");
