"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AlertCircle, CheckCircle2, ChevronRight, Download, Loader2, Lock, Mail, Printer } from "lucide-react";

import { PaymentButton, type PaidOrder } from "@/components/tool/PaymentButton";
import type { Price } from "@/lib/pricing";

export type InitialOrderState = {
  orderId: string;
  status: "paid" | "pending";
  declined?: boolean;
  customerEmail: string;
  emailed: boolean;
};

type Props = {
  title: string;
  price: Price;
  photoHref: string;
  /** Null when the print sheet can't be made (no spec for this photo). */
  sheetHref: string | null;
  note: string;
  resultId: string;
  /** Where "New photo" goes: the page the photo was made on. */
  resetHref: string;
  supportEmail: string;
  initialOrder: InitialOrderState | null;
  onPaidChange?: (paid: boolean) => void;
};

const EMAIL_RE = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

/** The buy/download panel: PayPal checkout before payment, unlocked downloads after. */
export function DownloadPanel({
  title,
  price,
  photoHref,
  sheetHref,
  note,
  resultId,
  resetHref,
  supportEmail,
  initialOrder,
  onPaidChange,
}: Props) {
  const [order, setOrder] = useState<InitialOrderState | null>(initialOrder);
  const [email, setEmail] = useState(initialOrder?.customerEmail ?? "");
  const [emailTouched, setEmailTouched] = useState(false);
  const [resendState, setResendState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [resendMsg, setResendMsg] = useState<string | null>(null);

  const activeOrder =
    initialOrder?.status === "paid" && order?.status !== "paid" ? initialOrder : order;

  const emailValid = EMAIL_RE.test(email.trim());
  const isPending = Boolean(activeOrder?.status === "pending" && !activeOrder?.declined);
  const pendingOrderId = isPending ? activeOrder?.orderId : undefined;

  useEffect(() => {
    if (!pendingOrderId) return;
    let stopped = false;

    const poll = async () => {
      try {
        const res = await fetch(`/api/orders/status?orderID=${encodeURIComponent(pendingOrderId)}`, {
          cache: "no-store",
        });
        const data = (await res.json()) as {
          ok?: boolean;
          status?: "paid" | "pending";
          paypalStatus?: string | null;
          emailed?: boolean;
        };
        if (stopped || !data.ok) return;
        const declined = data.paypalStatus === "denied" || data.paypalStatus === "reversed";
        if (data.status === "paid" || declined) {
          setOrder((prev) =>
            prev
              ? {
                  ...prev,
                  status: data.status === "paid" ? "paid" : prev.status,
                  declined,
                  emailed: Boolean(data.emailed),
                }
              : prev,
          );
          if (data.status === "paid") onPaidChange?.(true);
        }
      } catch {
        // Retry on the next interval.
      }
    };

    const timer = setInterval(() => void poll(), 15_000);
    void poll();
    return () => {
      stopped = true;
      clearInterval(timer);
    };
  }, [pendingOrderId, onPaidChange]);

  async function handleResendEmail() {
    if (resendState === "sending") return;
    setResendState("sending");
    setResendMsg(null);
    try {
      const res = await fetch("/api/orders/resend", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ resultId }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        emailed?: boolean;
        error?: string;
      };
      if (res.ok && data.emailed) {
        setResendState("sent");
        setOrder((prev) => {
          const base = prev ?? activeOrder;
          return base ? { ...base, emailed: true } : base;
        });
        setResendMsg("Email sent. Check your inbox and spam folder.");
      } else {
        setResendState("error");
        setResendMsg(data.error || "Could not resend right now. Please use the download buttons above.");
      }
    } catch {
      setResendState("error");
      setResendMsg("Could not reach the server. Please use the download buttons above.");
    }
  }

  function handleSuccess(paid: PaidOrder) {
    const next: InitialOrderState = {
      orderId: paid.orderID,
      status: paid.pending ? "pending" : "paid",
      customerEmail: email.trim().toLowerCase(),
      emailed: Boolean(paid.emailed),
    };
    setOrder(next);
    if (!paid.pending) onPaidChange?.(true);
  }

  return (
    <section aria-labelledby="order-heading" className="rounded-[21px] bg-white p-5 sm:p-6">
      <div className="flex items-baseline justify-between gap-4">
        <h2 id="order-heading" className="text-[15px] font-medium text-[var(--ink)]">
          {title}
        </h2>
        <p className="text-[28px] font-semibold leading-none tracking-[-0.02em] tabular-nums text-[var(--ink)]">
          {price.label}
        </p>
      </div>
      <p className="mt-1.5 text-[13px] leading-5 text-[var(--muted)]">
        One-time payment in {price.currency}. No account or subscription.
      </p>

      {activeOrder?.declined ? (
        <div className="mt-4 space-y-3">
          <p role="alert" className="flex items-start gap-2 rounded-xl bg-red-50 p-3.5 text-[13px] leading-5 text-red-800">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
            <span>
              PayPal declined the pending payment (<span className="font-mono">{activeOrder.orderId}</span>). No files were unlocked.
            </span>
          </p>
          <button
            type="button"
            onClick={() => setOrder(null)}
            className="apple-pill apple-pill--primary w-full"
          >
            Try another payment method
          </button>
        </div>
      ) : activeOrder?.status === "pending" ? (
        <div className="mt-4 space-y-3">
          <div role="status" className="flex items-start gap-2.5 rounded-xl bg-[#f5f5f7] p-3.5 text-[13px] leading-5 text-[var(--ink)]">
            <Loader2 className="mt-0.5 h-4 w-4 shrink-0 animate-spin text-[#0b1d3a]" aria-hidden="true" />
            <span>
              PayPal is confirming your payment (<span className="font-mono">{activeOrder.orderId}</span>). Your downloads will unlock here and be emailed to{" "}
              <strong>{activeOrder.customerEmail}</strong> as soon as it clears.
            </span>
          </div>
        </div>
      ) : activeOrder?.status === "paid" ? (
        <div className="mt-4 space-y-3">
          <div role="status" className="flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 p-3.5 text-[13px] leading-5 text-emerald-900">
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" aria-hidden="true" />
            <span>
              Paid (Ref <span className="font-mono">{activeOrder.orderId}</span>).{" "}
              {activeOrder.emailed
                ? `A copy was sent to ${activeOrder.customerEmail}.`
                : `Download your files below.`}
            </span>
          </div>

          <div className="flex flex-col gap-2">
            <a href={photoHref} className="apple-pill apple-pill--primary w-full" download>
              <Download className="h-[18px] w-[18px]" aria-hidden="true" />
              Download photo
            </a>
            {sheetHref ? (
              <a href={sheetHref} className="apple-pill apple-pill--secondary w-full" download>
                <Printer className="h-[18px] w-[18px]" aria-hidden="true" />
                Download print sheet
              </a>
            ) : null}
          </div>

          <p className="text-[12px] leading-5 text-[var(--muted)]">
            {activeOrder.customerEmail ? (
              <>
                <button
                  type="button"
                  onClick={() => void handleResendEmail()}
                  disabled={resendState === "sending"}
                  className="apple-link font-medium disabled:opacity-50"
                >
                  {resendState === "sending" ? "Sending email…" : "Resend email"}
                </button>
                {" · "}
              </>
            ) : null}
            Need help? Write to{" "}
            <a
              href={`mailto:${supportEmail}?subject=${encodeURIComponent(`Order ${activeOrder.orderId}`)}`}
              className="apple-link"
            >
              {supportEmail}
            </a>
            .
          </p>
          {resendMsg && (
            <p
              role={resendState === "error" ? "alert" : "status"}
              className={`text-[12px] leading-4 ${
                resendState === "error" ? "text-[#d70015]" : "text-emerald-700"
              }`}
            >
              {resendMsg}
            </p>
          )}
        </div>
      ) : (
        <div className="mt-4 space-y-3">
          <div>
            <label htmlFor="ausipix-email" className="block text-[13px] font-medium text-[var(--ink)]">
              Email for your files &amp; receipt
            </label>
            <div
              className={`mt-1.5 flex items-center gap-2 rounded-xl border bg-white px-3 transition-shadow focus-within:ring-2 focus-within:ring-[#5b21b6]/20 ${
                emailTouched && !emailValid ? "border-[#d70015]" : "border-[#5b21b6]"
              }`}
            >
              <Mail className="h-4 w-4 shrink-0 text-[var(--muted)]" aria-hidden="true" />
              <input
                id="ausipix-email"
                type="email"
                inputMode="email"
                autoComplete="email"
                placeholder="you@example.com"
                aria-invalid={emailTouched && !emailValid}
                aria-describedby="ausipix-email-hint"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onBlur={() => setEmailTouched(true)}
                className="w-full bg-transparent py-2.5 text-[15px] text-[var(--ink)] outline-none! placeholder:text-[var(--muted)]/60"
                required
              />
            </div>
            <p
              id="ausipix-email-hint"
              className={`mt-1 text-[12px] leading-4 ${
                emailTouched && !emailValid ? "font-medium text-[#d70015]" : "text-[var(--muted)]"
              }`}
            >
              {emailTouched && !emailValid
                ? "Enter a valid email address before paying."
                : `We will email your digital JPEG${sheetHref ? " and 4 × 6 print sheet" : ""} here.`}
            </p>
          </div>

          <div className="relative isolate pt-1">
            {!emailValid && (
              <button
                type="button"
                onClick={() => {
                  setEmailTouched(true);
                  document.getElementById("ausipix-email")?.focus();
                }}
                aria-label="Enter a valid email address to enable PayPal checkout"
                className="absolute inset-0 z-10 cursor-not-allowed bg-transparent"
              />
            )}
            <div className={emailValid ? "" : "opacity-55"} aria-disabled={!emailValid}>
              <PaymentButton
                amount={price.amount}
                currency={price.currency}
                description={title}
                resultId={resultId}
                disabled={!emailValid}
                getOrderDetails={() => ({ email: email.trim().toLowerCase() })}
                onSuccess={handleSuccess}
              />
            </div>
          </div>

          <p className="flex items-center justify-center gap-1.5 text-center text-[12px] leading-4 text-[var(--muted)]">
            <Lock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>
              Secure PayPal or card checkout ·{" "}
              <Link href="/terms-of-service" className="apple-link">
                Terms
              </Link>{" "}
              ·{" "}
              <Link href="/refund-policy" className="apple-link">
                Refund policy
              </Link>
            </span>
          </p>
        </div>
      )}

      <p className="mt-4 text-[13px] leading-5 text-[var(--muted)]">{note}</p>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t border-[var(--line)] pt-5">
        <p className="min-w-0 text-[12px] leading-5 text-[var(--muted)]">
          Ref <span className="break-all tabular-nums">{resultId}</span>
        </p>
        <Link href={resetHref} className="apple-link inline-flex items-center text-[15px]">
          New photo
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
