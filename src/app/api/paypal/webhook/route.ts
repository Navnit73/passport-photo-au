import { NextResponse } from "next/server";

import { completePendingOrder } from "@/lib/order-delivery";
import {
  applyLatestPayPalStatus,
  getPayPalEventsCollection,
  isDbConfigured,
  PAYPAL_EVENT_STATUS,
} from "@/lib/orders";
import { getPayPalAccessToken, getPayPalApiBase } from "@/lib/paypal-server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

interface PayPalEvent {
  id: string;
  event_type: string;
  create_time?: string;
  resource?: {
    id?: string;
    status?: string;
    amount?: { value?: string; currency_code?: string };
    supplementary_data?: { related_ids?: { order_id?: string } };
  };
}

async function verifySignature(req: Request, rawBody: string): Promise<boolean> {
  const clientId = process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID;
  const secret = process.env.PAYPAL_CLIENT_SECRET;
  const webhookId = process.env.PAYPAL_WEBHOOK_ID;
  if (!clientId || !secret || !webhookId) {
    console.error("[paypal-webhook] missing env", {
      clientId: Boolean(clientId),
      secret: Boolean(secret),
      webhookId: Boolean(webhookId),
    });
    return false;
  }

  const accessToken = await getPayPalAccessToken();
  const h = req.headers;
  const res = await fetch(`${getPayPalApiBase()}/v1/notifications/verify-webhook-signature`, {
    method: "POST",
    headers: { Authorization: `Bearer ${accessToken}`, "Content-Type": "application/json" },
    // Pass exact raw webhook_event JSON bytes so signature verification matches PayPal's digest.
    body: `${JSON.stringify({
      auth_algo: h.get("paypal-auth-algo"),
      cert_url: h.get("paypal-cert-url"),
      transmission_id: h.get("paypal-transmission-id"),
      transmission_sig: h.get("paypal-transmission-sig"),
      transmission_time: h.get("paypal-transmission-time"),
      webhook_id: webhookId,
    }).slice(0, -1)},"webhook_event":${rawBody}}`,
    cache: "no-store",
    signal: AbortSignal.timeout(15_000),
  });
  if (!res.ok) {
    console.error("[paypal-webhook] verify call failed", res.status, await res.text());
    return false;
  }
  const { verification_status } = (await res.json()) as { verification_status?: string };
  if (verification_status !== "SUCCESS") {
    console.error("[paypal-webhook] signature", verification_status, "env", process.env.PAYPAL_ENV ?? "live");
  }
  return verification_status === "SUCCESS";
}

export async function POST(req: Request) {
  const rawBody = await req.text();
  let event: PayPalEvent;
  try {
    event = JSON.parse(rawBody) as PayPalEvent;
  } catch {
    return NextResponse.json({ error: "invalid json" }, { status: 400 });
  }
  if (!event?.id || !event?.event_type) {
    return NextResponse.json({ error: "invalid event" }, { status: 400 });
  }

  try {
    if (!(await verifySignature(req, rawBody))) {
      return NextResponse.json({ error: "invalid signature" }, { status: 401 });
    }
  } catch (err) {
    console.error("[paypal-webhook] verify error", err);
    return NextResponse.json({ error: "verification error" }, { status: 500 });
  }

  if (!isDbConfigured()) return NextResponse.json({ received: true });

  try {
    const events = await getPayPalEventsCollection();
    const orderId = event.resource?.supplementary_data?.related_ids?.order_id;
    const paypalStatus = PAYPAL_EVENT_STATUS[event.event_type];
    const eventTime = event.create_time ? new Date(event.create_time) : new Date();

    await events.updateOne(
      { eventId: event.id },
      {
        $setOnInsert: {
          eventId: event.id,
          eventType: event.event_type,
          resourceId: event.resource?.id,
          orderId,
          paypalStatus,
          eventTime,
          amount: event.resource?.amount,
          createdAt: new Date(),
        },
      },
      { upsert: true },
    );

    if (orderId && paypalStatus) {
      await applyLatestPayPalStatus(orderId);
      if (event.event_type === "PAYMENT.CAPTURE.COMPLETED") {
        await completePendingOrder(orderId);
      }
    }
  } catch (err) {
    console.error("[paypal-webhook] db error", err);
    return NextResponse.json({ error: "server error" }, { status: 500 });
  }

  return NextResponse.json({ received: true });
}
