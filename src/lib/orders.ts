import "server-only";
import crypto from "crypto";
import type { Collection } from "mongodb";
import { getDb } from "@/lib/db";
import type { CurrencyCode } from "@/lib/pricing";

const ORDERS_COLLECTION = "orders";
const EVENTS_COLLECTION = "paypal_events";

export type VerificationStatus = "verified" | "pending" | "unverified" | "verification_failed";
export type MailStatus = "sent" | "failed" | "skipped";

export interface OrderRecord {
  orderId: string;
  status: "paid" | "pending";
  paypalStatus?: string;
  paypalStatusAt?: Date;
  verification: VerificationStatus;
  verificationNote?: string;
  amountSubunits: number;
  currency: CurrencyCode;
  expectedAmountSubunits: number;
  priceMatches: boolean;
  customerEmail: string;
  payerEmail?: string;
  payerName?: string;
  payerId?: string;
  resultId: string;
  countryCode: string;
  countryName: string;
  dimensions: string;
  widthMm?: number;
  heightMm?: number;
  imageUrl: string;
  visitorCountry: string | null;
  ipHash?: string;
  userAgent?: string;
  mail: { customer: MailStatus; admin: MailStatus; error?: string };
  createdAt: Date;
  updatedAt: Date;
}

let ordersIndexesReady: Promise<unknown> | null = null;
let eventIndexesReady: Promise<unknown> | null = null;

export function isDbConfigured(): boolean {
  return Boolean(process.env.MONGODB_URI);
}

export async function getOrdersCollection(): Promise<Collection<OrderRecord>> {
  const db = await getDb();
  const col = db.collection<OrderRecord>(ORDERS_COLLECTION);
  ordersIndexesReady ??= Promise.all([
    col.createIndex({ orderId: 1 }, { unique: true, name: "orderId_unique" }),
    col.createIndex({ resultId: 1, createdAt: -1 }, { name: "resultId_createdAt" }),
    col.createIndex({ customerEmail: 1, createdAt: -1 }, { name: "customerEmail_createdAt" }),
    col.createIndex({ createdAt: -1 }, { name: "createdAt_desc" }),
  ]).catch((err) => {
    ordersIndexesReady = null;
    throw err;
  });
  await ordersIndexesReady;
  return col;
}

export async function insertOrderOnce(
  record: Omit<OrderRecord, "createdAt" | "updatedAt" | "mail">,
): Promise<{ inserted: boolean; existing?: OrderRecord }> {
  const col = await getOrdersCollection();
  const now = new Date();
  const res = await col.updateOne(
    { orderId: record.orderId },
    {
      $setOnInsert: {
        ...record,
        mail: { customer: "skipped", admin: "skipped" },
        createdAt: now,
        updatedAt: now,
      },
    },
    { upsert: true },
  );
  if (res.upsertedCount === 1) return { inserted: true };
  const existing = await col.findOne({ orderId: record.orderId });
  return { inserted: false, existing: existing ?? undefined };
}

export async function updateOrderMail(orderId: string, mail: OrderRecord["mail"]) {
  const col = await getOrdersCollection();
  await col.updateOne({ orderId }, { $set: { mail, updatedAt: new Date() } });
}

export const PAYPAL_EVENT_STATUS: Record<string, string> = {
  "PAYMENT.CAPTURE.PENDING": "pending",
  "PAYMENT.CAPTURE.COMPLETED": "completed",
  "PAYMENT.CAPTURE.DENIED": "denied",
  "PAYMENT.CAPTURE.REFUNDED": "refunded",
  "PAYMENT.CAPTURE.REVERSED": "reversed",
};

export async function getPayPalEventsCollection() {
  const db = await getDb();
  const col = db.collection(EVENTS_COLLECTION);
  eventIndexesReady ??= Promise.all([
    col.createIndex({ eventId: 1 }, { unique: true, name: "eventId_unique" }),
    col.createIndex({ orderId: 1, eventTime: -1 }, { name: "orderId_eventTime" }),
  ]).catch((err) => {
    eventIndexesReady = null;
    throw err;
  });
  await eventIndexesReady;
  return col;
}

/** Sync order's paypalStatus to the latest webhook event by PayPal timestamp. */
export async function applyLatestPayPalStatus(orderId: string): Promise<string | null> {
  const events = await getPayPalEventsCollection();
  const latest = await events
    .find({ orderId, paypalStatus: { $exists: true } })
    .sort({ eventTime: -1 })
    .limit(1)
    .next();
  if (!latest) return null;
  const col = await getOrdersCollection();
  await col.updateOne(
    { orderId },
    {
      $set: {
        paypalStatus: latest.paypalStatus as string,
        paypalStatusAt: latest.eventTime as Date,
        updatedAt: new Date(),
      },
    },
  );
  return latest.paypalStatus as string;
}

/** Atomically transition a pending order to paid; only the winning caller delivers mails. */
export async function claimPendingOrder(orderId: string): Promise<OrderRecord | null> {
  const col = await getOrdersCollection();
  return col.findOneAndUpdate(
    { orderId, status: "pending" },
    { $set: { status: "paid", verification: "verified", updatedAt: new Date() } },
    { returnDocument: "after" },
  );
}

export async function getOrderByOrderId(orderId: string): Promise<OrderRecord | null> {
  const col = await getOrdersCollection();
  return col.findOne({ orderId });
}

export async function listPendingOrderIds(since: Date): Promise<string[]> {
  const col = await getOrdersCollection();
  const rows = await col
    .find({ status: "pending", createdAt: { $gte: since } }, { projection: { orderId: 1 } })
    .limit(200)
    .toArray();
  return rows.map((r) => r.orderId);
}

export async function getPaidOrderByResultId(resultId: string): Promise<OrderRecord | null> {
  if (!isDbConfigured()) return null;
  try {
    const col = await getOrdersCollection();
    return await col.findOne({ resultId, status: "paid" }, { sort: { createdAt: -1 } });
  } catch (error) {
    console.error("paid order lookup failed", resultId, error);
    return null;
  }
}

export async function getLatestOrderByResultId(resultId: string): Promise<OrderRecord | null> {
  if (!isDbConfigured()) return null;
  try {
    const col = await getOrdersCollection();
    return await col.findOne({ resultId }, { sort: { createdAt: -1 } });
  } catch (error) {
    console.error("latest order lookup failed", resultId, error);
    return null;
  }
}

export async function listFailedCustomerMailOrderIds(since: Date): Promise<string[]> {
  const col = await getOrdersCollection();
  const rows = await col
    .find(
      { status: "paid", "mail.customer": "failed", createdAt: { $gte: since } },
      { projection: { orderId: 1 } },
    )
    .limit(50)
    .toArray();
  return rows.map((r) => r.orderId);
}

const PAID_COOKIE_PREFIX = "ausipix_paid_";
export const paidCookieName = (resultId: string) => `${PAID_COOKIE_PREFIX}${resultId}`;

function tokenSecret(): string {
  return process.env.PAYPAL_CLIENT_SECRET || process.env.IP_HASH_SALT || "ausipix-fallback";
}

export function signPaidToken(resultId: string, orderId: string): string {
  const sig = crypto
    .createHmac("sha256", tokenSecret())
    .update(`${resultId}:${orderId}`)
    .digest("hex");
  return `${orderId}.${sig}`;
}

export function verifyPaidToken(token: string | undefined, resultId: string): string | null {
  if (!token) return null;
  const dot = token.indexOf(".");
  if (dot <= 0) return null;
  const orderId = token.slice(0, dot);
  if (!/^[A-Za-z0-9-]{5,64}$/.test(orderId)) return null;
  const expected = signPaidToken(resultId, orderId);
  const a = Buffer.from(token);
  const b = Buffer.from(expected);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;
  return orderId;
}
