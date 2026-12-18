import { cookies } from "next/headers";
import { NextResponse, type NextRequest } from "next/server";

import { getPaidOrderByResultId, paidCookieName, verifyPaidToken } from "@/lib/orders";
import { resultUrlsFor } from "@/lib/result-files";
import { business } from "@/lib/site";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/** Short download link embedded in PayPal receipts and order emails (/d/<resultId>). */
export async function GET(req: NextRequest, { params }: RouteContext<"/d/[resultId]">) {
  const { resultId } = await params;
  const notFound = () =>
    new NextResponse(
      `Download unavailable. Payment has not been confirmed or the link is invalid.\nSupport: ${business.email}\n`,
      {
        status: 404,
        headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" },
      },
    );

  if (!resultUrlsFor(resultId)) return notFound();
  const order = await getPaidOrderByResultId(resultId);
  const cookieOrderId = order
    ? order.orderId
    : verifyPaidToken((await cookies()).get(paidCookieName(resultId))?.value, resultId);
  if (!order && !cookieOrderId) return notFound();

  const target = new URL(`/api/photo/download?resultId=${encodeURIComponent(resultId)}`, req.url);
  return NextResponse.redirect(target, {
    status: 302,
    headers: { "Cache-Control": "no-store" },
  });
}
