// Run: pnpm check:pricing
import assert from "node:assert/strict";

import {
  formatMoney,
  isSupportedCurrency,
  priceForCountry,
  priceForCurrency,
} from "@/lib/pricing";

assert.equal(priceForCountry("AU").label, "A$11.99");
assert.equal(priceForCountry("au ").label, "A$11.99");
assert.equal(priceForCountry("GB").label, "£7.99");
assert.equal(priceForCountry("US").label, "US$8.99");
assert.equal(priceForCountry("IN").currency, "USD");
assert.equal(priceForCountry("XX").currency, "USD");
assert.equal(priceForCountry(null).currency, "USD");

assert.equal(isSupportedCurrency("AUD"), true);
assert.equal(isSupportedCurrency("GBP"), true);
assert.equal(isSupportedCurrency("USD"), true);
assert.equal(isSupportedCurrency("EUR"), false);
assert.equal(isSupportedCurrency(null), false);

assert.equal(priceForCurrency("AUD").amount, 11.99);
assert.equal(priceForCurrency("GBP").amount, 7.99);
assert.equal(priceForCurrency("USD").amount, 8.99);

assert.equal(formatMoney(1199, "AUD"), "A$11.99");
assert.equal(formatMoney(799, "GBP"), "£7.99");
assert.equal(formatMoney(899, "USD"), "US$8.99");

console.log("ok: pricing");
