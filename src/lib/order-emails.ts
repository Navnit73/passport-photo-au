import "server-only";
import { escapeHtml } from "@/lib/mail";
import type { OrderRecord } from "@/lib/orders";
import { formatMoney } from "@/lib/pricing";
import { absoluteUrl, business, site, siteUrl } from "@/lib/site";

const FONT = "-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif";

function emailShell(title: string, body: string, preheader = ""): string {
  const host = siteUrl.replace(/^https?:\/\//, "");
  return `<!doctype html>
<html lang="en-AU">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="color-scheme" content="light"><title>${escapeHtml(title)}</title></head>
<body style="margin:0;padding:0;background:#f5f5f7;font-family:${FONT};color:#1d1d1f;-webkit-font-smoothing:antialiased">
  <div style="display:none;max-height:0;overflow:hidden;opacity:0">${escapeHtml(preheader)}</div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f5f5f7;padding:32px 12px">
    <tr><td align="center">
      <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:600px">
        <tr><td style="padding:0 4px 16px;font-size:20px;font-weight:700;letter-spacing:-0.02em;color:#0b1d3a">
          ${escapeHtml(site.name)}
        </td></tr>
        <tr><td style="background:#ffffff;border-radius:18px;overflow:hidden">
          <div style="height:5px;background:#0b1d3a;line-height:5px;font-size:0">&nbsp;</div>
          <div style="padding:32px 32px 28px">
            <h1 style="margin:0 0 14px;font-size:24px;line-height:1.25;letter-spacing:-0.02em;color:#1d1d1f">${escapeHtml(title)}</h1>
            ${body}
          </div>
        </td></tr>
        <tr><td style="padding:20px 8px;color:#6e6e73;font-size:12px;line-height:1.7;text-align:center">
          Questions? Reply to this email or contact
          <a href="mailto:${escapeHtml(business.email)}" style="color:#0b1d3a">${escapeHtml(business.email)}</a>.<br>
          ${escapeHtml(site.name)} is an independent photo-preparation service and is not affiliated with any government agency.<br>
          <a href="${escapeHtml(siteUrl)}" style="color:#6e6e73">${escapeHtml(host)}</a> ·
          <a href="${escapeHtml(absoluteUrl("/terms-of-service"))}" style="color:#6e6e73">Terms</a> ·
          <a href="${escapeHtml(absoluteUrl("/refund-policy"))}" style="color:#6e6e73">Refunds</a> ·
          <a href="${escapeHtml(absoluteUrl("/privacy-policy"))}" style="color:#6e6e73">Privacy</a>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;
}

function row(label: string, value: string, strong = false): string {
  return `<tr><td style="padding:8px 0;color:#6e6e73;font-size:14px">${escapeHtml(label)}</td><td align="right" style="padding:8px 0;font-size:${strong ? 16 : 14}px;font-weight:${strong ? 700 : 600};color:#1d1d1f">${escapeHtml(value)}</td></tr>`;
}

export function customerOrderEmail(o: OrderRecord): { subject: string; html: string; text: string } {
  const price = formatMoney(o.expectedAmountSubunits, o.currency);
  const downloadUrl = absoluteUrl(`/d/${encodeURIComponent(o.resultId)}`);
  const previewUrl = absoluteUrl(`/preview/${encodeURIComponent(o.resultId)}`);
  const docLabel = `${o.countryName} passport photo`;
  const dims = o.dimensions.replace("x", " × ");
  const hasSheet = Boolean(o.widthMm && o.heightMm);
  const subject = `Your ${o.countryName} passport photo is ready — Order ${o.orderId}`;

  const html = emailShell(
    "Your passport photo is ready",
    `<p style="margin:0 0 22px;font-size:15px;line-height:1.65;color:#3d4654">Thank you for your order. Your <strong style="color:#1d1d1f">${escapeHtml(docLabel)}</strong> (${escapeHtml(dims)} px) is attached to this email${hasSheet ? " alongside your 4 × 6 in print sheet" : ""}, and you can also download it anytime using the link below.</p>

<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f5f5f7;border-radius:14px">
  <tr>
    <td style="padding:20px">
      <div style="font-size:12px;font-weight:700;letter-spacing:0.06em;text-transform:uppercase;color:#0b1d3a">Ready to download</div>
      <div style="margin:6px 0 4px;font-size:17px;font-weight:700;color:#1d1d1f">${escapeHtml(docLabel)}</div>
      <div style="font-size:13px;color:#6e6e73">${escapeHtml(dims)} px · JPEG${hasSheet ? ` · ${o.widthMm} × ${o.heightMm} mm 4×6 print sheet attached` : ""}</div>
      <a href="${escapeHtml(downloadUrl)}" style="display:inline-block;margin-top:16px;background:#0b1d3a;color:#ffffff;text-decoration:none;font-weight:600;font-size:15px;padding:12px 22px;border-radius:980px">Download photo</a>
      <a href="${escapeHtml(previewUrl)}" style="display:inline-block;margin-top:16px;margin-left:8px;color:#0066cc;text-decoration:none;font-weight:500;font-size:14px;padding:12px 10px">Open preview page</a>
    </td>
  </tr>
</table>

<h2 style="margin:28px 0 6px;font-size:16px;color:#1d1d1f">Payment receipt</h2>
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-top:1px solid #d2d2d7">
  ${row(hasSheet ? "Digital photo & 4×6 print sheet" : "Digital photo", price)}
  ${row("PayPal order", o.orderId)}
  ${row("Result ID", o.resultId)}
  <tr><td colspan="2" style="border-top:1px solid #d2d2d7;font-size:0;line-height:0">&nbsp;</td></tr>
  ${row(`Total paid (${o.currency})`, price, true)}
</table>

<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="margin-top:24px">
  <tr><td style="padding:16px 18px;background:#f5f5f7;border-radius:12px;font-size:13px;line-height:1.65;color:#3d4654">
    <strong style="color:#1d1d1f">Next steps</strong><br>
    1. Online forms: upload the single JPEG file without cropping or resizing.<br>
    2. Printing: print the 4 × 6 in sheet at 100% scale (do not select “fit to page”) on glossy or matte photo paper.
  </td></tr>
</table>`,
    `Your ${docLabel} is attached and ready to download (${price}).`,
  );

  const text = [
    "Your passport photo is ready",
    "",
    `Document: ${docLabel} (${dims} px)`,
    `Download link: ${downloadUrl}`,
    `Preview page: ${previewUrl}`,
    hasSheet ? "Your digital JPEG and 4x6 print sheet JPEG are attached." : "Your digital JPEG is attached.",
    "",
    `Total paid (${o.currency}): ${price}`,
    `PayPal order: ${o.orderId}`,
    `Result ID: ${o.resultId}`,
    "",
    `Support: ${business.email}`,
    siteUrl,
  ].join("\n");

  return { subject, html, text };
}

export function adminOrderEmail(o: OrderRecord): { subject: string; html: string; text: string } {
  const price = formatMoney(o.amountSubunits, o.currency);
  const flags = [
    o.priceMatches ? "" : `PRICE MISMATCH (expected ${formatMoney(o.expectedAmountSubunits, o.currency)})`,
    o.verification === "verified"
      ? ""
      : `PayPal ${o.verification}${o.verificationNote ? `: ${o.verificationNote}` : ""}`,
  ].filter(Boolean);

  const subject = `New order ${price} — ${o.countryName} (${o.orderId})`;
  const html = emailShell(
    `New order: ${price}`,
    `${
      flags.length
        ? `<p style="margin:0 0 16px;padding:12px;background:#fef2f2;color:#991b1b;border-radius:10px;font-size:13px;font-weight:600">${flags
            .map(escapeHtml)
            .join("<br>")}</p>`
        : ""
    }
<table role="presentation" width="100%" cellpadding="0" cellspacing="0">
  ${row("PayPal Order", o.orderId)}
  ${row("Amount", `${price} (${o.currency})`)}
  ${row("Customer Email", o.customerEmail)}
  ${row("PayPal Payer", [o.payerName, o.payerEmail].filter(Boolean).join(" · ") || "—")}
  ${row("Country", `${o.countryName} [${o.countryCode}]`)}
  ${row("Dimensions", `${o.dimensions} px`)}
  ${row("Visitor Country", o.visitorCountry || "unknown")}
  ${row("Verification", o.verification)}
  ${row("Result ID", o.resultId)}
</table>
<p style="margin:18px 0 0"><a href="${escapeHtml(absoluteUrl(`/preview/${o.resultId}`))}" style="color:#0066cc;font-weight:600">Open preview page</a></p>`,
  );

  const text = [
    `New order ${price} (${o.currency})`,
    ...flags,
    `PayPal Order: ${o.orderId}`,
    `Customer: ${o.customerEmail}`,
    `Payer: ${[o.payerName, o.payerEmail].filter(Boolean).join(" · ") || "—"}`,
    `Country: ${o.countryName} [${o.countryCode}] (${o.dimensions} px)`,
    `Visitor Country: ${o.visitorCountry || "unknown"}`,
    `Verification: ${o.verification}`,
    `Result ID: ${o.resultId}`,
  ].join("\n");

  return { subject, html, text };
}
