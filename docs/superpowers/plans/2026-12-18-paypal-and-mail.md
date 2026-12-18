# PayPal Checkout & Email Delivery Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Add PayPal payment gating (server-side order creation, capture, verification, webhook, and pending-order sweep) and SMTP/Resend email delivery (digital photo + 4×6 print sheet attachments + admin alerts) to AusiPix (`passport-photo-au`), modeled on `de.photo`.

**Architecture:** Pre-payment, `/preview/[id]` displays only the annotated preview (`_preview.jpg`) and collects the customer's email + PayPal Smart Buttons checkout. After `/api/paypal/capture-order` captures and verifies the server-computed price in MongoDB (`orders` collection), the server sends the customer confirmation email (attaching the digital JPEG and 4×6 print sheet) plus an admin notification via `nodemailer` using the SMTP credentials in `.env.local`, and unlocks `/api/photo/download`, `/api/photo/sheet`, and `/d/[resultId]`.

**Tech Stack:** Next.js 16.5.2 (App Router), React 19, TypeScript, `@paypal/react-paypal-js`, `nodemailer`, `zod`, `mongodb`, `sharp`, `tsx` (`node:assert/strict` tests).

## Global Constraints

- Never trust client-supplied prices, currencies, or image URLs for billing or delivery; derive price from `src/lib/pricing.ts` and image URLs/dimensions from `getPhotoRecord(resultId)` / `resultUrlsFor(resultId)` on the server.
- Mail delivery must use the SMTP environment variables configured in `/Users/navnitrai/personal_project/passport-photo-au/.env.local` (`SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `MAIL_FROM`, `MAIL_TO`), with optional `RESEND_API_KEY` support matching `de.photo`.
- Download routes (`/api/photo/download`, `/api/photo/sheet`, `/d/[resultId]`) must require a verified `paid` order in MongoDB for `resultId`.
- Never log or commit secrets from `.env.local`.
- Preserve existing `.apple-page` / `.apple-pill` visual design on `/preview/[id]` and all existing tests (`pnpm check:pricing`, `pnpm check:content`, `print-sheet.test.ts`, `country-search.test.ts`).

## Review Focus

- **Unpaid download bypass:** Calling `/api/photo/download`, `/api/photo/sheet`, or `/d/[resultId]` without a paid order must return HTTP 402/404 and never fetch or return the clean Cloudinary photo.
- **Price / currency / resultId tampering:** Calling `/api/paypal/capture-order` with an order captured for a different `resultId` or mismatched amount/currency must fail verification (HTTP 409), alert admin via email, and never mark the order paid.
- **Duplicate capture / reload idempotency:** Re-submitting `capture-order` after `ORDER_ALREADY_CAPTURED` or refreshing `/preview/[id]` after payment must not double-send emails or re-lock the download UI.
- **Pending PayPal payments (eCheck):** A `PENDING` capture must store `status: "pending"`, poll `/api/orders/status`, and deliver emails exactly once via `claimPendingOrder` when webhook or `/api/orders/sweep` confirms completion.
- **Email / attachment resilience:** If SMTP delivery fails or print sheet generation fails for missing spec, the paid order must still persist in MongoDB and remain downloadable on `/preview/[id]`.

---

### Task 1: Dependencies, Environment Configuration, and Pricing Helpers

**Files:**
- Modify: `package.json` (via `pnpm add`)
- Modify: `.env.local`
- Modify: `src/lib/pricing.ts`
- Modify: `scripts/check-pricing.ts`

**Interfaces:**
- Produces in `src/lib/pricing.ts`:
  - `export type CurrencyCode = Price["currency"];`
  - `export function isSupportedCurrency(code: string | null | undefined): code is CurrencyCode`
  - `export function priceForCurrency(currency: CurrencyCode): Price`
  - `export function formatMoney(subunits: number, currency: CurrencyCode): string`

- [ ] **Step 1: Write failing pricing tests in `scripts/check-pricing.ts`**

Add assertions for `isSupportedCurrency`, `priceForCurrency("AUD" | "GBP" | "USD")`, and `formatMoney(1199, "AUD")` (`"A$11.99"`), `formatMoney(799, "GBP")` (`"£7.99"`), `formatMoney(899, "USD")` (`"US$8.99"`).

- [ ] **Step 2: Run test to verify it fails**

Run: `pnpm check:pricing`
Expected: FAIL (`isSupportedCurrency` / `priceForCurrency` / `formatMoney` not exported).

- [ ] **Step 3: Install packages and update `.env.local` + `src/lib/pricing.ts`**

- Install `@paypal/react-paypal-js`, `nodemailer`, `zod`, and `-D @types/nodemailer` via `pnpm add`.
- Add `NEXT_PUBLIC_PAYPAL_CLIENT_ID`, `PAYPAL_CLIENT_SECRET`, `PAYPAL_ENV`, `PAYPAL_WEBHOOK_ID=` (commented for `ausipix.com`), `IP_HASH_SALT`, and `CRON_SECRET` to `.env.local`.
- Implement `CurrencyCode`, `isSupportedCurrency`, `priceForCurrency`, and `formatMoney` in `src/lib/pricing.ts`.

- [ ] **Step 4: Run test to verify it passes**

Run: `pnpm check:pricing`
Expected: `ok: pricing`

---

### Task 2: Mail Transport and Shared Print-Sheet Rendering

**Files:**
- Create: `src/lib/mail.ts`
- Modify: `src/lib/print-sheet.ts`
- Modify: `src/app/api/photo/sheet/route.ts`
- Test: `scripts/mail-and-orders.test.ts`

**Interfaces:**
- Produces in `src/lib/mail.ts`:
  - `export function isMailConfigured(): boolean`
  - `export const MAIL_FROM: () => string`
  - `export const MAIL_TO: () => string`
  - `export interface MailAttachment { filename: string; content: Buffer }`
  - `export interface MailMessage { to: string; subject: string; html: string; text: string; replyTo?: string; attachments?: MailAttachment[] }`
  - `export async function sendMail(msg: MailMessage): Promise<string>`
  - `export function escapeHtml(value: string): string`
- Produces in `src/lib/print-sheet.ts`:
  - `export async function renderPrintSheet(photoBytes: Buffer, width: number, height: number): Promise<Buffer>`

- [ ] **Step 1: Write unit test for `escapeHtml` and `renderPrintSheet`**

Create `scripts/mail-and-orders.test.ts` testing `escapeHtml` XSS escaping and `renderPrintSheet` producing a valid non-empty JPEG buffer from a synthetic `sharp` input.

- [ ] **Step 2: Run test to verify it fails**

Run: `pnpm tsx scripts/mail-and-orders.test.ts`
Expected: FAIL (`mail.ts` / `renderPrintSheet` missing).

- [ ] **Step 3: Implement `src/lib/mail.ts` and extract `renderPrintSheet` into `src/lib/print-sheet.ts`**

- Implement `src/lib/mail.ts` following `de.photo/src/lib/mail.ts` (SMTP via `nodemailer` using `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `MAIL_FROM`, `MAIL_TO`, with optional `RESEND_API_KEY`).
- Extract `renderPrintSheet` into `src/lib/print-sheet.ts` and update `src/app/api/photo/sheet/route.ts` to call it.

- [ ] **Step 4: Run test to verify it passes**

Run: `pnpm tsx scripts/mail-and-orders.test.ts && pnpm tsx scripts/print-sheet.test.ts`
Expected: PASS

---

### Task 3: MongoDB Orders & PayPal Server Modules

**Files:**
- Create: `src/lib/orders.ts`
- Create: `src/lib/paypal-server.ts`
- Create: `src/lib/paypal-verify.ts`
- Create: `src/lib/order-emails.ts`
- Create: `src/lib/order-delivery.ts`
- Modify: `scripts/mail-and-orders.test.ts`

**Interfaces:**
- Produces in `src/lib/orders.ts`: `OrderRecord`, `VerificationStatus`, `MailStatus`, `PAYPAL_EVENT_STATUS`, `isDbConfigured`, `insertOrderOnce`, `updateOrderMail`, `claimPendingOrder`, `getOrderByOrderId`, `getPaidOrderByResultId`, `getLatestOrderByResultId`, `listPendingOrderIds`, `getPayPalEventsCollection`, `applyLatestPayPalStatus`.
- Produces in `src/lib/paypal-server.ts`: `isPayPalConfigured`, `createPayPalOrder`, `capturePayPalOrder`, `getPayPalOrder`, `CaptureResult`.
- Produces in `src/lib/paypal-verify.ts`: `verifyPayPalOrder`.
- Produces in `src/lib/order-emails.ts`: `customerOrderEmail(o: OrderRecord)`, `adminOrderEmail(o: OrderRecord)`.
- Produces in `src/lib/order-delivery.ts`: `deliverOrder(base: NewOrder)`, `completePendingOrder(orderId: string)`.

- [ ] **Step 1: Add email template & order-helper tests to `scripts/mail-and-orders.test.ts`**

Assert `customerOrderEmail` escapes HTML, formats price (`A$11.99`), includes `/d/<resultId>` and `orderId`; assert `adminOrderEmail` surfaces mismatch/verification warning flags.

- [ ] **Step 2: Run test to verify it fails**

Run: `pnpm tsx scripts/mail-and-orders.test.ts`
Expected: FAIL (`order-emails` / `orders` missing).

- [ ] **Step 3: Implement `orders.ts`, `paypal-server.ts`, `paypal-verify.ts`, `order-emails.ts`, and `order-delivery.ts`**

- Reuse `getDb` from `src/lib/db.ts` (`MONGODB_DB=auphoto`) with collections `"orders"` and `"paypal_events"`.
- In `order-delivery.ts`, fetch the photo via `fetchResultImage(record.imageUrl)` and attach both the digital JPEG and the 4×6 print sheet JPEG (via `renderPrintSheet` when `widthMm`/`heightMm` are present) to the customer email, using `business.email` as `replyTo`.

- [ ] **Step 4: Run tests to verify they pass**

Run: `pnpm tsx scripts/mail-and-orders.test.ts`
Expected: PASS

---

### Task 4: PayPal, Order Status, Sweep, and Gated Download API Routes

**Files:**
- Create: `src/app/api/paypal/create-order/route.ts`
- Create: `src/app/api/paypal/capture-order/route.ts`
- Create: `src/app/api/paypal/webhook/route.ts`
- Create: `src/app/api/orders/status/route.ts`
- Create: `src/app/api/orders/sweep/route.ts`
- Create: `src/app/d/[resultId]/route.ts`
- Modify: `src/app/api/photo/download/route.ts`
- Modify: `src/app/api/photo/sheet/route.ts`

**Interfaces:**
- Consumes: `src/lib/pricing.ts`, `src/lib/photo-records.ts`, `src/lib/photo-api.ts`, `src/lib/result-files.ts`, `src/lib/paypal-server.ts`, `src/lib/order-delivery.ts`, `src/lib/orders.ts`, `src/lib/print-sheet.ts`.

- [ ] **Step 1: Create PayPal and Order API routes**

- `POST /api/paypal/create-order`: validates `resultId` (`resultUrlsFor`), picks server price from `isSupportedCurrency(currency) ? priceForCurrency(currency) : priceForCountry(cf-ipcountry)`, creates PayPal order with `customId: resultId` and `/d/${resultId}` link in description.
- `POST /api/paypal/capture-order`: validates `{ orderID, resultId, email }` with `zod` and `resultUrlsFor(resultId)`, loads `getPhotoRecord(resultId)` + `getCountrySpec`, captures (or fetches on `ORDER_ALREADY_CAPTURED`), checks `COMPLETED` / `PENDING`, exact currency & subunit amount, and `customId === resultId` (alerting `MAIL_TO()` on mismatch), then calls `deliverOrder(...)`.
- `POST /api/paypal/webhook`: verifies PayPal signature (`PAYPAL_WEBHOOK_ID`), upserts event, updates order status, completes pending orders on `PAYMENT.CAPTURE.COMPLETED`.
- `GET /api/orders/status` and `POST /api/orders/sweep`.

- [ ] **Step 2: Gate `/api/photo/download`, `/api/photo/sheet`, and add `/d/[resultId]`**

- Require `resultId` and `getPaidOrderByResultId(resultId)` on `/api/photo/download` and `/api/photo/sheet` (returning `402` if unpaid). Support `?inline=1` on `/api/photo/download` for the paid preview image.
- `/d/[resultId]` checks `getPaidOrderByResultId(resultId)` and streams or redirects to `/api/photo/download?resultId=...`, returning `404` plain text if unpaid.

---

### Task 5: PayPal Checkout UI & Gated Preview Page

**Files:**
- Create: `src/components/tool/PaymentButton.tsx`
- Modify: `src/components/tool/DownloadPanel.tsx`
- Modify: `src/components/tool/PreviewResult.tsx`
- Modify: `src/app/preview/[id]/page.tsx`

**Interfaces:**
- Consumes: `src/lib/pricing.ts`, `src/lib/orders.ts` (server-side in `PreviewPage`), `/api/paypal/create-order`, `/api/paypal/capture-order`, `/api/orders/status`, `/api/photo/download`, `/api/photo/sheet`.

- [ ] **Step 1: Implement `src/components/tool/PaymentButton.tsx`**

Wrap `PayPalScriptProvider` (`currency`, `intent: "capture"`, `locale: "en_AU"`) and `PayPalButtons`, using refs for `disabled`, `onSuccess`, and `getOrderDetails`, plus `INSTRUMENT_DECLINED` restart and accessible status banners.

- [ ] **Step 2: Update `DownloadPanel.tsx`, `PreviewResult.tsx`, and `src/app/preview/[id]/page.tsx`**

- `PreviewPage`: loads `getLatestOrderByResultId(id)`; passes `previewSrc` (`record?.previewUrl ?? urls.preview`) and initial order status (`paid` / `pending` / `null`) — never exposing the clean `_photo.jpg` URL before payment.
- `DownloadPanel`: renders email field + `<PaymentButton />` when unpaid, polling status banner when pending, and unlocked `"Download photo"` / `"Download print sheet"` buttons + order/email confirmation when paid.
- `PreviewResult`: shows `previewSrc` with context-menu/drag guard and preview note when unpaid, and switches to `/api/photo/download?resultId=${id}&inline=1` when paid.

- [ ] **Step 3: Full verification**

Run:
- `pnpm check:pricing`
- `pnpm check:content`
- `pnpm tsx scripts/print-sheet.test.ts`
- `pnpm tsx scripts/country-search.test.ts`
- `pnpm tsx scripts/mail-and-orders.test.ts`
- `pnpm lint`
- `pnpm build`
Expected: All checks, lint, and production build pass with zero errors.
