"use client";

import { useEffect, useRef, useState } from "react";
import { PayPalButtons, PayPalScriptProvider, usePayPalScriptReducer } from "@paypal/react-paypal-js/sdk-v5";
import { AlertCircle, CheckCircle2, Info, Loader2 } from "lucide-react";

const CLIENT_ID = process.env.NEXT_PUBLIC_PAYPAL_CLIENT_ID || "test";

export interface PaidOrder {
  orderID: string;
  payerID: string;
  name: string;
  email: string;
  pending?: boolean;
  emailed?: boolean;
}

export interface PaymentButtonProps {
  amount: number;
  currency: string;
  description: string;
  resultId: string;
  disabled?: boolean;
  getOrderDetails: () => { email: string };
  onSuccess: (order: PaidOrder) => void;
}

type Toast = { message: string; type: "success" | "error" | "info" } | null;

function ScriptStatus() {
  const [{ isPending, isRejected }] = usePayPalScriptReducer();
  if (isRejected) {
    return (
      <p role="alert" className="flex items-start gap-2 rounded-xl bg-red-50 p-3.5 text-sm text-red-800">
        <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
        PayPal checkout could not be loaded. Refresh the page or try again shortly.
      </p>
    );
  }
  if (isPending) {
    return (
      <p className="flex items-center justify-center gap-2 py-4 text-sm text-[var(--muted)]" aria-live="polite">
        <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
        Loading PayPal checkout…
      </p>
    );
  }
  return null;
}

export function PaymentButton({
  amount,
  currency,
  description,
  resultId,
  disabled = false,
  getOrderDetails,
  onSuccess,
}: PaymentButtonProps) {
  const [toast, setToast] = useState<Toast>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const buttonActions = useRef<{ enable: () => Promise<void>; disable: () => Promise<void> } | null>(null);
  const disabledRef = useRef(disabled);
  // Keep latest callbacks in refs because PayPalButtons only rebinds on forceReRender.
  const onSuccessRef = useRef(onSuccess);
  const orderDetailsRef = useRef(getOrderDetails);

  useEffect(() => {
    onSuccessRef.current = onSuccess;
    orderDetailsRef.current = getOrderDetails;
  });

  useEffect(() => {
    disabledRef.current = disabled;
    void (disabled ? buttonActions.current?.disable() : buttonActions.current?.enable());
  }, [disabled]);

  useEffect(
    () => () => {
      if (toastTimer.current) clearTimeout(toastTimer.current);
    },
    [],
  );

  const showToast = (message: string, type: NonNullable<Toast>["type"] = "info") => {
    if (toastTimer.current) clearTimeout(toastTimer.current);
    setToast({ message, type });
    toastTimer.current = setTimeout(() => setToast(null), 6500);
  };

  return (
    <div className="w-full">
      {CLIENT_ID === "test" && (
        <p className="mb-3 rounded-xl border border-amber-200 bg-amber-50 p-3 text-xs font-medium text-amber-900">
          PayPal test mode is active. Set NEXT_PUBLIC_PAYPAL_CLIENT_ID for live payments.
        </p>
      )}

      <PayPalScriptProvider
        key={currency}
        options={{ clientId: CLIENT_ID, currency, intent: "capture", locale: "en_AU" }}
      >
        <ScriptStatus />
        <PayPalButtons
          style={{ layout: "vertical", shape: "pill", color: "blue", label: "pay" }}
          forceReRender={[amount, currency, description, resultId]}
          onInit={(_data, actions) => {
            buttonActions.current = actions;
            if (disabledRef.current) void actions.disable();
          }}
          onClick={(_data, actions) => {
            return disabledRef.current ? actions.reject() : actions.resolve();
          }}
          createOrder={async () => {
            const res = await fetch("/api/paypal/create-order", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({ currency, resultId, description }),
            });
            const data = (await res.json().catch(() => ({}))) as { ok?: boolean; id?: string };
            if (!res.ok || !data.ok || !data.id) throw new Error("create-order failed");
            return data.id;
          }}
          onApprove={async (data, actions) => {
            showToast("Confirming your payment…", "info");

            let result: {
              ok?: boolean;
              code?: string;
              pending?: boolean;
              emailed?: boolean;
              orderID?: string;
              payerID?: string;
              name?: string;
              email?: string;
            };
            try {
              const res = await fetch("/api/paypal/capture-order", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                  ...orderDetailsRef.current(),
                  orderID: data.orderID,
                  resultId,
                }),
              });
              result = await res.json();
            } catch (err) {
              console.error("PayPal capture error:", err);
              showToast(
                "Could not confirm the payment. Check your PayPal account before trying again.",
                "error",
              );
              return;
            }

            if (!result.ok) {
              if (result.code === "INSTRUMENT_DECLINED") {
                showToast("Your payment method was declined. Please choose another method.", "error");
                return actions.restart();
              }
              showToast(
                "Payment could not be verified. Contact support if your account was charged.",
                "error",
              );
              return;
            }

            showToast(
              result.pending
                ? "Payment submitted and awaiting PayPal clearance…"
                : "Payment complete. Unlocking your downloads…",
              result.pending ? "info" : "success",
            );
            onSuccessRef.current({
              orderID: result.orderID || data.orderID,
              payerID: result.payerID || "",
              name: result.name || "",
              email: result.email || "",
              pending: result.pending,
              emailed: result.emailed,
            });
          }}
          onError={(err) => {
            console.error("PayPal error:", err);
            showToast("Payment failed. Please try again or use a different payment method.", "error");
          }}
          onCancel={() => showToast("Payment cancelled. You can try again whenever you are ready.", "info")}
        />
      </PayPalScriptProvider>

      {toast && (
        <div
          role={toast.type === "error" ? "alert" : "status"}
          className={`mt-3 flex items-start gap-2.5 rounded-xl p-3.5 text-sm ${
            toast.type === "success"
              ? "border border-emerald-200 bg-emerald-50 text-emerald-900"
              : toast.type === "error"
                ? "border border-red-200 bg-red-50 text-red-800"
                : "bg-[#f5f5f7] text-[var(--ink)]"
          }`}
        >
          {toast.type === "success" ? (
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-700" aria-hidden="true" />
          ) : toast.type === "error" ? (
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
          ) : (
            <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#0b1d3a]" aria-hidden="true" />
          )}
          <span>{toast.message}</span>
        </div>
      )}
    </div>
  );
}
