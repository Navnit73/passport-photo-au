import { NextResponse, type NextRequest } from "next/server";
import { z } from "zod";

import { sendOrderMails } from "@/lib/order-delivery";
import { getPaidOrderByResultId, isDbConfigured, updateOrderMail } from "@/lib/orders";
import { resultUrlsFor } from "@/lib/result-files";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const Schema = z.object({
  resultId: z.string().trim().min(1).max(127),
});

/** Re-send the order email to the stored customerEmail for an already-paid result. */
export async function POST(req: NextRequest) {
  if (!isDbConfigured()) {
    return NextResponse.json({ ok: false, error: "Database unavailable." }, { status: 503 });
  }

  const parsed = Schema.safeParse(await req.json().catch(() => null));
  if (!parsed.success || !resultUrlsFor(parsed.data.resultId)) {
    return NextResponse.json({ ok: false, error: "Invalid photo reference." }, { status: 422 });
  }

  const order = await getPaidOrderByResultId(parsed.data.resultId);
  if (!order) {
    return NextResponse.json({ ok: false, error: "Paid order not found." }, { status: 404 });
  }

  if (
    order.mail?.customer === "sent" &&
    Date.now() - new Date(order.updatedAt).getTime() < 60_000
  ) {
    return NextResponse.json(
      { ok: false, error: "Email was sent just now. Please check your inbox or wait a minute." },
      { status: 429 },
    );
  }

  const mail = await sendOrderMails(order);
  await updateOrderMail(order.orderId, mail).catch((err) =>
    console.error("[orders/resend] mail update failed:", err),
  );

  return NextResponse.json({
    ok: mail.customer === "sent",
    emailed: mail.customer === "sent",
  });
}
