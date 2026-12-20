import { NextResponse } from "next/server";
import { getStripe } from "@/lib/stripe";

export const runtime = "nodejs";

export async function POST(request: Request) {
  const signature = request.headers.get("stripe-signature");
  const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

  if (!signature || !webhookSecret) {
    return NextResponse.json({ error: "Webhook signature configuration is missing." }, { status: 400 });
  }

  try {
    const rawBody = await request.text();
    const stripe = getStripe();
    const event = stripe.webhooks.constructEvent(rawBody, signature, webhookSecret);

    if (event.type === "checkout.session.completed" || event.type === "checkout.session.async_payment_succeeded") {
      const session = event.data.object;
      console.info("Stripe checkout payment completed:", session.id, session.payment_status);
    } else if (event.type === "checkout.session.async_payment_failed") {
      const session = event.data.object;
      console.warn("Stripe checkout payment failed:", session.id);
    }

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error("Stripe webhook verification failed:", error);
    return NextResponse.json({ error: "Invalid Stripe webhook signature." }, { status: 400 });
  }
}
