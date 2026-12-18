import "server-only";
import nodemailer, { type Transporter } from "nodemailer";

/**
 * Sends transactional emails via SMTP from .env.local (SMTP_HOST/SMTP_PORT/SMTP_USER/SMTP_PASS),
 * or Resend if RESEND_API_KEY is configured.
 */

const resendConfigured = () => Boolean(process.env.RESEND_API_KEY);
const smtpConfigured = () =>
  Boolean(process.env.SMTP_HOST && process.env.SMTP_USER && process.env.SMTP_PASS);

export function isMailConfigured(): boolean {
  return resendConfigured() || smtpConfigured();
}

function createSmtpTransporter(): Transporter {
  // Fresh connection per order avoids stale idle-socket ECONNRESET errors on Gmail SMTP.
  return nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT || 587),
    secure: process.env.SMTP_SECURE === "true",
    auth: { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS },
    connectionTimeout: 15_000,
    greetingTimeout: 10_000,
    socketTimeout: 20_000,
  });
}

export const MAIL_FROM = () => process.env.MAIL_FROM || process.env.SMTP_USER || "";
export const MAIL_TO = () => process.env.MAIL_TO || process.env.SMTP_USER || "";

export interface MailAttachment {
  filename: string;
  content: Buffer;
}

export interface MailMessage {
  to: string;
  subject: string;
  html: string;
  text: string;
  replyTo?: string;
  attachments?: MailAttachment[];
}

async function sendOnce(msg: MailMessage): Promise<string> {
  if (!resendConfigured()) {
    const info = await createSmtpTransporter().sendMail({ from: MAIL_FROM(), ...msg });
    return info.messageId;
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: MAIL_FROM(),
      to: [msg.to],
      subject: msg.subject,
      html: msg.html,
      text: msg.text,
      ...(msg.replyTo ? { reply_to: msg.replyTo } : {}),
      ...(msg.attachments?.length
        ? {
            attachments: msg.attachments.map((a) => ({
              filename: a.filename,
              content: a.content.toString("base64"),
            })),
          }
        : {}),
    }),
    cache: "no-store",
    signal: AbortSignal.timeout(20_000),
  });
  const data = (await res.json().catch(() => ({}))) as { id?: string; message?: string };
  if (!res.ok || !data.id) throw new Error(`resend ${res.status}: ${data.message || "unknown"}`);
  return data.id;
}

export async function sendMail(msg: MailMessage): Promise<string> {
  if (!isMailConfigured()) {
    throw new Error("Mail not configured (set SMTP_HOST/SMTP_USER/SMTP_PASS or RESEND_API_KEY).");
  }
  try {
    return await sendOnce(msg);
  } catch (firstErr) {
    await new Promise((r) => setTimeout(r, 500));
    try {
      return await sendOnce(msg);
    } catch {
      throw firstErr;
    }
  }
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
