
import Link from "next/link";
import { Suspense } from "react";
import { connection } from "next/server";
import { getStripe } from "@/lib/stripe";

type SuccessPageProps = {
  searchParams: Promise<{ session_id?: string }>;
};

async function SuccessContent({ searchParams }: SuccessPageProps) {
  await connection();

  const { session_id } = await searchParams;
  let paid = false;

  if (session_id) {
    try {
      const session = await getStripe().checkout.sessions.retrieve(session_id);
      paid = session.payment_status === "paid";
    } catch (error) {
      console.error("Stripe verification error:", error);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-5 py-16">
      <section className="w-full max-w-lg rounded-3xl border bg-white p-8 text-center shadow-xl">
        <div className="text-4xl">{paid ? "✓" : "…"}</div>

        <h1 className="mt-6 text-3xl font-bold text-[#102b50]">
          {paid ? "Payment successful" : "Payment status pending"}
        </h1>

        <p className="mt-4 text-slate-600">
          {paid
            ? "Your $29.00 payment has been confirmed by Stripe. Keep your payment receipt."
            : "Payment is not yet confirmed. Please check your Stripe receipt."}
        </p>

        <Link
          href="/"
          className="mt-8 inline-flex rounded-xl bg-blue-600 px-6 py-3 font-bold text-white"
        >
          Return to website
        </Link>
      </section>
    </main>
  );
}

export default function SuccessPage(props: SuccessPageProps) {
  return (
    <Suspense
      fallback={
        <main className="flex min-h-screen items-center justify-center">
          Verifying payment...
        </main>
      }
    >
      <SuccessContent {...props} />
    </Suspense>
  );
}
