import "server-only";
import type { VerificationStatus } from "@/lib/orders";
import { getPayPalOrder, isPayPalConfigured } from "@/lib/paypal-server";

/** Re-verify a PayPal order directly against PayPal (used when completing pending orders). */
export async function verifyPayPalOrder(
  orderId: string,
  expected: { value: string; currency: string; customId?: string },
): Promise<{ status: VerificationStatus; note?: string }> {
  if (!isPayPalConfigured()) {
    return { status: "unverified", note: "PayPal not configured" };
  }

  try {
    const order = await getPayPalOrder(orderId);
    if (!order.ok) {
      return { status: "verification_failed", note: order.code || "order lookup failed" };
    }

    const expectedSubunits = Math.round(Number(expected.value) * 100);
    const actualSubunits = Math.round(Number(order.amount) * 100);
    const matches =
      order.orderStatus === "COMPLETED" &&
      (order.captureStatus === "COMPLETED" || order.captureStatus === "PENDING") &&
      actualSubunits === expectedSubunits &&
      order.currency === expected.currency &&
      (!expected.customId || order.customId === expected.customId.slice(0, 127));

    if (!matches) {
      return {
        status: "verification_failed",
        note: `status=${order.orderStatus} capture=${order.captureStatus} amount=${order.amount} ${order.currency}`,
      };
    }

    return order.captureStatus === "PENDING"
      ? { status: "pending", note: "capture pending" }
      : { status: "verified" };
  } catch (err) {
    return { status: "verification_failed", note: err instanceof Error ? err.message : "error" };
  }
}
