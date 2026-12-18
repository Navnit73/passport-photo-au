// Run: pnpm tsx --conditions=react-server scripts/mail-and-orders.test.ts
import assert from "node:assert/strict";
import sharp from "sharp";

import { escapeHtml } from "@/lib/mail";
import { adminOrderEmail, customerOrderEmail } from "@/lib/order-emails";
import { signPaidToken, verifyPaidToken, type OrderRecord } from "@/lib/orders";
import { renderPrintSheet } from "@/lib/print-sheet";

async function main() {
  assert.equal(
    escapeHtml(`<script>alert("x&y'z")</script>`),
    "&lt;script&gt;alert(&quot;x&amp;y&#39;z&quot;)&lt;/script&gt;",
  );

  const sampleOrder: OrderRecord = {
    orderId: "PAYPAL123456",
    status: "paid",
    verification: "verified",
    amountSubunits: 1199,
    currency: "AUD",
    expectedAmountSubunits: 1199,
    priceMatches: true,
    customerEmail: "buyer@example.com",
    payerEmail: "payer@example.com",
    payerName: "Jane <Doe>",
    resultId: "11111111-2222-3333-4444-555555555555",
    countryCode: "AU",
    countryName: "Australia",
    dimensions: "413x531",
    widthMm: 35,
    heightMm: 45,
    imageUrl: "https://res.cloudinary.com/ddxu2wqfm/image/upload/passport/results/11111111-2222-3333-4444-555555555555_photo.jpg",
    visitorCountry: "AU",
    mail: { customer: "skipped", admin: "skipped" },
    createdAt: new Date("2026-12-18T00:00:00Z"),
    updatedAt: new Date("2026-12-18T00:00:00Z"),
  };

  const customerMsg = customerOrderEmail(sampleOrder);
  assert.ok(customerMsg.html.includes("A$11.99"));
  assert.ok(customerMsg.html.includes("PAYPAL123456"));
  assert.ok(customerMsg.html.includes("/d/11111111-2222-3333-4444-555555555555"));
  assert.ok(customerMsg.text.includes("A$11.99"));

  const flaggedOrder: OrderRecord = {
    ...sampleOrder,
    priceMatches: false,
    verification: "verification_failed",
    verificationNote: "amount mismatch",
  };
  const adminMsg = adminOrderEmail(flaggedOrder);
  assert.ok(adminMsg.html.includes("Jane &lt;Doe&gt;"));
  assert.ok(adminMsg.html.includes("PRICE MISMATCH"));
  assert.ok(adminMsg.text.includes("amount mismatch"));

  const rid = sampleOrder.resultId;
  const token = signPaidToken(rid, "ORDER999");
  assert.equal(verifyPaidToken(token, rid), "ORDER999");
  assert.equal(verifyPaidToken(token, "00000000-0000-0000-0000-000000000000"), null);
  assert.equal(verifyPaidToken(`${token}x`, rid), null);
  assert.equal(verifyPaidToken("malformed", rid), null);

  const photo = await sharp({
    create: { width: 413, height: 531, channels: 3, background: "#e2e8f0" },
  })
    .jpeg()
    .toBuffer();

  const sheet = await renderPrintSheet(photo, 413, 531);
  const meta = await sharp(sheet).metadata();
  assert.equal(meta.format, "jpeg");
  assert.equal(meta.width, 1800);
  assert.equal(meta.height, 1200);
  assert.equal(meta.density, 300);

  console.log("mail-and-orders: ok");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
