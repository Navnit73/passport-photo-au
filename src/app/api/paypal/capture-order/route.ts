import { NextResponse, type NextRequest } from "next/server";
import crypto from "crypto";
import { z } from "zod";

import { MAIL_TO, sendMail } from "@/lib/mail";
import { deliverOrder } from "@/lib/order-delivery";
import { paidCookieName, signPaidToken } from "@/lib/orders";
import { capturePayPalOrder, getPayPalOrder, isPayPalConfigured } from "@/lib/paypal-server";
import { getCountrySpec } from "@/lib/photo-api";
import { getPhotoRecord } from "@/lib/photo-records";
import { isSupportedCurrency, priceForCurrency } from "@/lib/pricing";
import { resultUrlsFor } from "@/lib/result-files";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const Schema = z.object({
  orderID: z.string().trim().min(5).max(64).regex(/^[A-Za-z0-9-]+$/),
  resultId: z.string().trim().min(1).max(127),
  email: z.string().trim().toLowerCase().email().max(254),
});

async function alertAdmin(orderID: string, detail: unknown) {
  console.error("[paypal] capture mismatch", orderID, detail);
  if (!MAIL_TO()) return;
  const serialized = JSON.stringify(detail, null, 2);
  await sendMail({
    to: MAIL_TO(),
    subject: `[ALERT] PayPal capture verification mismatch — ${orderID}`,
    text: `PayPal order ${orderID} was captured, but verification failed. Please inspect and refund if needed.\n\n${serialized}`,
    html: `<p>PayPal order <b>${orderID}</b> was captured, but verification failed. Please inspect and refund if needed.</p><pre>${serialized.replace(/</g, "&lt;")}</pre>`,
  }).catch((err) => console.error("[paypal] admin alert failed:", err instanceof Error ? err.message : err));
}

export async function POST(req: NextRequest) {
  if (!isPayPalConfigured()) {
    return NextResponse.json({ ok: false, error: "Payment is not configured." }, { status: 503 });
  }

  const parsed = Schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success) {
    return NextResponse.json({ ok: false, code: "INVALID", error: "Invalid request." }, { status: 422 });
  }

  const { orderID, resultId, email } = parsed.data;
  const urls = resultUrlsFor(resultId);
  if (!urls) {
    return NextResponse.json({ ok: false, code: "INVALID", error: "Invalid photo reference." }, { status: 422 });
  }

  let cap;
  try {
    cap = await capturePayPalOrder(orderID);
    if (!cap.ok && cap.code === "ORDER_ALREADY_CAPTURED") {
      cap = await getPayPalOrder(orderID);
    }
  } catch (err) {
    console.error("[paypal] capture-order:", err instanceof Error ? err.message : err);
    return NextResponse.json({ ok: false, error: "Could not reach PayPal." }, { status: 502 });
  }

  if (!cap.ok) {
    return NextResponse.json(
      { ok: false, code: cap.code, error: "Payment was not completed." },
      { status: 422 },
    );
  }

  const currency = isSupportedCurrency(cap.currency) ? cap.currency : null;
  const expectedSubunits = currency ? Math.round(priceForCurrency(currency).amount * 100) : null;
  const capturedSubunits = Math.round(Number(cap.amount) * 100);

  const good =
    cap.orderStatus === "COMPLETED" &&
    (cap.captureStatus === "COMPLETED" || cap.captureStatus === "PENDING") &&
    currency !== null &&
    expectedSubunits !== null &&
    Number.isFinite(capturedSubunits) &&
    capturedSubunits === expectedSubunits &&
    cap.customId === resultId;

  if (!good) {
    await alertAdmin(orderID, { ...cap, payerEmail: undefined, expectedResultId: resultId });
    return NextResponse.json(
      { ok: false, code: "MISMATCH", error: "Payment could not be verified." },
      { status: 409 },
    );
  }

  const record = await getPhotoRecord(resultId);
  const countryCode = (record?.country || "AU").toUpperCase();
  const spec = await getCountrySpec(countryCode);

  const pending = cap.captureStatus === "PENDING";
  const ip =
    req.headers.get("cf-connecting-ip") ||
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    "unknown";

  const delivery = await deliverOrder({
    orderId: orderID,
    status: pending ? "pending" : "paid",
    verification: pending ? "pending" : "verified",
    amountSubunits: capturedSubunits,
    currency,
    expectedAmountSubunits: expectedSubunits,
    priceMatches: true,
    customerEmail: email,
    payerEmail: cap.payerEmail || undefined,
    payerName: cap.payerName || undefined,
    payerId: cap.payerId || undefined,
    resultId,
    countryCode,
    countryName: spec?.country.name || (countryCode === "AU" ? "Australia" : countryCode),
    dimensions: record?.dimensions || "413x531",
    widthMm: spec?.photo_spec.width_mm,
    heightMm: spec?.photo_spec.height_mm,
    imageUrl: record?.imageUrl || urls.image,
    visitorCountry: req.headers.get("cf-ipcountry")?.trim().toUpperCase() || null,
    ipHash: crypto
      .createHash("sha256")
      .update(`${process.env.IP_HASH_SALT || "ausipix"}:${ip}`)
      .digest("hex")
      .slice(0, 20),
    userAgent: req.headers.get("user-agent")?.slice(0, 300) || undefined,
  });

  const response = NextResponse.json({
    ok: true,
    pending: delivery.pending,
    emailed: delivery.emailed,
    orderID,
    payerID: cap.payerId || "",
    name: cap.payerName || "",
    email: cap.payerEmail || "",
  });

  if (!delivery.pending) {
    response.cookies.set(paidCookieName(resultId), signPaidToken(resultId, orderID), {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      path: "/",
      maxAge: 7 * 24 * 60 * 60,
    });
  }

  return response;
}
