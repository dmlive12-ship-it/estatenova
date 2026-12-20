import { NextResponse } from "next/server";
import { getStripe } from "@/lib/stripe";


export async function POST(request: Request) {
  try {
    const stripe = getStripe();
    const origin = new URL(request.url).origin;

    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      payment_method_types: ["card"],
      line_items: [
        {
          quantity: 1,
          price_data: {
            currency: "usd",
            unit_amount: 2900,
            product_data: {
              name: "Credit Report Service",
              description: "One-time credit report request assistance service fee.",
            },
          },
        },
      ],
      success_url: `${origin}/success?session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/cancel`,
      billing_address_collection: "auto",
      metadata: {
        product: "credit_report_service",
        service_price_usd: "29.00",
      },
    });

    if (!session.url) {
      return NextResponse.json({ error: "Stripe did not return a checkout URL." }, { status: 502 });
    }

    return NextResponse.json({ url: session.url });
  } catch (error) {
    console.error("Stripe checkout creation failed:", error);
    return NextResponse.json(
      { error: "Unable to start secure checkout. Please check the Stripe server configuration and try again." },
      { status: 500 },
    );
  }
}
