# EstateNova Stripe setup

## What is included
- A server-side Stripe Checkout session for the fixed $29.00 USD one-time service fee.
- A checkout button in the existing pricing section.
- A success page that retrieves the Checkout Session from Stripe and checks `payment_status`.
- A cancel page.
- A webhook endpoint that verifies Stripe signatures.

## 1. Add environment variables
Create `.env.local` in the project root (do not upload or commit it):

```env
STRIPE_SECRET_KEY=sk_test_your_test_secret_key
STRIPE_WEBHOOK_SECRET=whsec_your_webhook_signing_secret
```

Use Stripe test-mode keys first. The secret key must remain server-side and must never be placed in a `NEXT_PUBLIC_` variable or browser code.

## 2. Install dependencies
The supplied `package.json` already includes the Stripe SDK. From the folder containing `package.json`, run:

```powershell
npm install
```

## 3. Run locally

```powershell
npm run dev
```

Open `http://localhost:3000`, go to Pricing, and click **Pay $29.00 Securely**.

## 4. Configure the webhook for local testing
Install and sign in to the official Stripe CLI, then run this in a second terminal while the Next.js server is running:

```powershell
stripe listen --forward-to localhost:3000/api/webhook
```

Copy the `whsec_...` signing secret printed by Stripe CLI into `.env.local` as `STRIPE_WEBHOOK_SECRET`, then restart the Next.js server.

For a deployed website, add a webhook endpoint in Stripe Dashboard pointing to:

`https://YOUR_DOMAIN/api/webhook`

Subscribe to `checkout.session.completed`, `checkout.session.async_payment_succeeded`, and `checkout.session.async_payment_failed`. Use the endpoint's signing secret as `STRIPE_WEBHOOK_SECRET`.

## Important
- This integration does not store customer records or payment records in Supabase. Stripe remains the payment processor and source of payment status. Database persistence and order fulfillment should be added only after the desired customer/order data model and privacy requirements are defined.
- Do not collect or store full card numbers, CVCs, or other card details on this website. Stripe Checkout hosts the card-entry page.
- Before switching to live mode, verify the service description, refund policy, business identity, applicable disclosures, and that the service complies with Stripe's restricted-business rules and applicable law.
- Do not switch to live keys until test payments and webhook delivery have been verified.
