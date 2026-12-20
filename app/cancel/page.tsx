import Link from "next/link";

export default function CancelPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-50 px-5 py-16">
      <section className="w-full max-w-lg rounded-3xl border border-slate-200 bg-white p-8 text-center shadow-xl sm:p-12">
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-slate-100 text-3xl text-slate-600">×</div>
        <h1 className="mt-6 text-3xl font-extrabold text-[#102b50]">Checkout canceled</h1>
        <p className="mt-4 leading-7 text-slate-600">No payment was completed through this checkout session. You can return to the pricing section and try again whenever you are ready.</p>
        <Link href="/#pricing" className="mt-8 inline-flex rounded-xl bg-blue-600 px-6 py-3 font-bold text-white hover:bg-blue-700">Return to pricing</Link>
      </section>
    </main>
  );
}
