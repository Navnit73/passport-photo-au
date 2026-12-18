import "server-only";
import { isMailConfigured, MAIL_TO, sendMail, type MailAttachment } from "@/lib/mail";
import { adminOrderEmail, customerOrderEmail } from "@/lib/order-emails";
import {
  applyLatestPayPalStatus,
  claimPendingOrder,
  getOrderByOrderId,
  insertOrderOnce,
  isDbConfigured,
  updateOrderMail,
  type OrderRecord,
} from "@/lib/orders";
import { verifyPayPalOrder } from "@/lib/paypal-verify";
import { renderPrintSheet } from "@/lib/print-sheet";
import { fetchResultImage } from "@/lib/result-files";
import { business } from "@/lib/site";

async function orderAttachments(record: OrderRecord): Promise<MailAttachment[]> {
  const out: MailAttachment[] = [];
  let photo: Buffer | undefined;
  try {
    const res = await fetchResultImage(record.imageUrl);
    photo = res.bytes;
    out.push({
      filename: `passport-photo-${record.countryCode.toLowerCase()}-${record.dimensions}.jpg`,
      content: photo,
    });
  } catch (err) {
    console.error("[orders] photo fetch failed:", err instanceof Error ? err.message : err);
  }

  if (photo && record.widthMm && record.heightMm) {
    try {
      const wPx = Math.round((record.widthMm / 25.4) * 300);
      const hPx = Math.round((record.heightMm / 25.4) * 300);
      const sheet = await renderPrintSheet(photo, wPx, hPx);
      out.push({
        filename: `passport-photo-${record.countryCode.toLowerCase()}-4x6-print-sheet.jpg`,
        content: sheet,
      });
    } catch (err) {
      console.error("[orders] sheet generation failed:", err instanceof Error ? err.message : err);
    }
  }
  return out;
}

export async function sendOrderMails(record: OrderRecord): Promise<OrderRecord["mail"]> {
  const mail: OrderRecord["mail"] = { customer: "skipped", admin: "skipped" };
  if (!isMailConfigured()) {
    console.error("[orders] mail skipped: SMTP/Resend not configured", record.orderId);
    return mail;
  }

  const replyTo = business.email || MAIL_TO();
  const attachments = await orderAttachments(record);
  const [c, a] = await Promise.allSettled([
    sendMail({ to: record.customerEmail, replyTo, attachments, ...customerOrderEmail(record) }),
    MAIL_TO()
      ? sendMail({ to: MAIL_TO(), replyTo: record.customerEmail, ...adminOrderEmail(record) })
      : Promise.reject(new Error("MAIL_TO empty")),
  ]);

  mail.customer = c.status === "fulfilled" ? "sent" : "failed";
  mail.admin = a.status === "fulfilled" ? "sent" : "failed";
  const errors = [c, a]
    .filter((r): r is PromiseRejectedResult => r.status === "rejected")
    .map((r) => (r.reason instanceof Error ? r.reason.message : String(r.reason)));
  if (errors.length) {
    mail.error = errors.join(" | ").slice(0, 500);
    console.error("[orders] mail error:", mail.error);
  }
  return mail;
}

export type NewOrder = Omit<OrderRecord, "createdAt" | "updatedAt" | "mail">;

/**
 * Persist a PayPal-confirmed order idempotently and send delivery emails once.
 * Retries resend only if the previous send explicitly failed.
 */
export async function deliverOrder(base: NewOrder): Promise<{ emailed: boolean; pending: boolean }> {
  const now = new Date();
  let record: OrderRecord = {
    ...base,
    mail: { customer: "skipped", admin: "skipped" },
    createdAt: now,
    updatedAt: now,
  };
  let send = base.status === "paid";
  let saved = false;

  if (isDbConfigured()) {
    for (let attempt = 0; attempt < 2 && !saved; attempt++) {
      try {
        const res = await insertOrderOnce(base);
        saved = true;
        if (!res.inserted && res.existing) {
          if (res.existing.status === "pending" && base.status === "paid") {
            const done = await completePendingOrder(base.orderId);
            return { emailed: done?.mail?.customer === "sent", pending: done?.status === "pending" };
          }
          record = res.existing;
          send = record.status === "paid" && record.mail?.customer === "failed";
          if (record.mail?.customer === "sent") return { emailed: true, pending: false };
        }
      } catch (err) {
        if (attempt === 0) {
          await new Promise((r) => setTimeout(r, 250));
          continue;
        }
        console.error("[orders] DB save failed:", err instanceof Error ? err.message : err);
        if (MAIL_TO() && isMailConfigured()) {
          void sendMail({
            to: MAIL_TO(),
            subject: `[ALERT] Paid order DB save failed — ${base.orderId}`,
            text: `Order ${base.orderId} for ${base.customerEmail} (result ${base.resultId}) was paid, but MongoDB insert failed.\nError: ${err instanceof Error ? err.message : String(err)}`,
            html: `<p>Order <b>${base.orderId}</b> for ${base.customerEmail} (result <code>${base.resultId}</code>) was paid, but MongoDB insert failed.</p>`,
          }).catch(() => null);
        }
      }
    }
  } else {
    console.error("[orders] MONGODB_URI not set — order not saved:", base.orderId);
  }

  let emailed = false;
  if (send) {
    const mail = await sendOrderMails(record);
    emailed = mail.customer === "sent";
    if (saved) {
      await updateOrderMail(base.orderId, mail).catch((err) =>
        console.error("[orders] mail update failed:", err),
      );
    }
  }
  if (saved) await applyLatestPayPalStatus(base.orderId).catch(() => null);
  return { emailed, pending: record.status === "pending" };
}

/** Finalize a pending PayPal order once PayPal confirms capture completion. */
export async function completePendingOrder(orderId: string): Promise<OrderRecord | null> {
  const order = await getOrderByOrderId(orderId);
  if (!order || order.status !== "pending") return order;

  const verification = await verifyPayPalOrder(orderId, {
    value: (order.expectedAmountSubunits / 100).toFixed(2),
    currency: order.currency,
    customId: order.resultId,
  });
  if (verification.status !== "verified") return order;

  const claimed = await claimPendingOrder(orderId);
  if (!claimed) return getOrderByOrderId(orderId);

  const mail = await sendOrderMails(claimed);
  await updateOrderMail(orderId, mail);
  return { ...claimed, mail };
}
