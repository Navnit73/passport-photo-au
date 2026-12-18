import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";

import { createPayPalOrder, isPayPalConfigured } from "@/lib/paypal-server";
import { isSupportedCurrency, priceForCountry, priceForCurrency } from "@/lib/pricing";
import { resultUrlsFor } from "@/lib/result-files";
import { siteUrl } from "@/lib/site";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

function describeOrder(description: string, resultId: string): string {
  const link = ` | Download: ${siteUrl}/d/${resultId}`;
  if (link.length > 100) return description.slice(0, 127);
  return description.slice(0, 127 - link.length) + link;
}

const Schema = z.object({
  currency: z.string().trim().toUpperCase().length(3).optional(),
  resultId: z.string().trim().min(1).max(127),
  description: z.string().trim().max(127).default("Passport photo & print sheet"),
});

/** Create a PayPal order with a server-determined price (never trusts client amounts). */
export async function POST(req: NextRequest) {
  if (!isPayPalConfigured()) {
    return NextResponse.json({ ok: false, error: "Payment is not configured." }, { status: 503 });
  }

  const parsed = Schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success || !resultUrlsFor(parsed.data.resultId)) {
    return NextResponse.json({ ok: false, error: "Invalid order request." }, { status: 422 });
  }

  const { currency, resultId, description } = parsed.data;
  let price;
  if (currency !== undefined) {
    if (!isSupportedCurrency(currency)) {
      return NextResponse.json({ ok: false, error: "Unsupported currency." }, { status: 422 });
    }
    price = priceForCurrency(currency);
  } else {
    price = priceForCountry(req.headers.get("cf-ipcountry"));
  }

  try {
    const id = await createPayPalOrder({
      value: price.amount.toFixed(2),
      currency: price.currency,
      description: describeOrder(description, resultId),
      customId: resultId,
    });
    return NextResponse.json({ ok: true, id });
  } catch (err) {
    console.error("[paypal] create-order:", err instanceof Error ? err.message : err);
    return NextResponse.json({ ok: false, error: "Could not reach PayPal." }, { status: 502 });
  }
}
