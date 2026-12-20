import CheckoutButton from "@/components/checkout-button";


const features = [
  {
    icon: "🛡️",
    title: "Secure Process",
    description: "Your information is handled through a secure and privacy-conscious process."
  },
  {
    icon: "📊",
    title: "Credit Report",
    description: "Receive assistance obtaining your personal credit report through an authorized process."
  },
  {
    icon: "👤",
    title: "Personal Support",
    description: "Get assistance with your report request and delivery."
  },
  {
    icon: "🔒",
    title: "Privacy Focused",
    description: "Your personal information is treated with care and confidentiality."
  }
];

const steps = [
  ["01", "Choose Your Service", "Select the $29 credit report service."],
  ["02", "Submit Your Request", "Provide the required information and authorization."],
  ["03", "Report Processing", "Your request is processed through an authorized provider."],
  ["04", "Receive Your Report", "Access your report securely when it is ready."]
];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#f5f7fb] text-slate-900">
      {/* Header */}
      <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <a href="#" className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#102b50] text-xl text-white">
              ✓
            </div>
            <div>
              <div className="text-xl font-extrabold tracking-tight text-[#102b50]">
                CREDIT<span className="text-blue-600">CHECK</span>
              </div>
              <div className="text-[9px] font-semibold tracking-[2px] text-slate-500">
                REPORT SERVICES
              </div>
            </div>
          </a>

          <nav className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
            <a href="#services" className="hover:text-blue-600">Services</a>
            <a href="#how-it-works" className="hover:text-blue-600">How It Works</a>
            <a href="#pricing" className="hover:text-blue-600">Pricing</a>
            <a href="#contact" className="hover:text-blue-600">Contact</a>
          </nav>

          <a href="#pricing" className="rounded-lg bg-blue-600 px-5 py-3 text-sm font-bold text-white hover:bg-blue-700">
            Get Started
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="relative overflow-hidden bg-[#102b50]">
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-blue-500/20 blur-3xl" />
        <div className="absolute -bottom-40 left-1/3 h-96 w-96 rounded-full bg-cyan-400/10 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-20 md:grid-cols-2 md:py-28">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold text-cyan-200">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              PERSONAL CREDIT REPORT SERVICES
            </div>

            <h1 className="text-4xl font-extrabold leading-tight tracking-tight text-white md:text-6xl">
              Take Control of
              <span className="block text-cyan-300">Your Credit Journey.</span>
            </h1>

            <p className="mt-6 max-w-lg text-base leading-8 text-slate-300">
              Request assistance obtaining your personal credit report through a secure, transparent and customer-focused service.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <a href="#pricing" className="rounded-xl bg-blue-500 px-7 py-4 font-bold text-white shadow-lg hover:bg-blue-400">
                Get Your Credit Report →
              </a>
              <a href="#how-it-works" className="rounded-xl border border-white/30 px-7 py-4 font-semibold text-white hover:bg-white/10">
                Learn More
              </a>
            </div>

            <div className="mt-9 flex flex-wrap gap-6 text-sm text-slate-300">
              <span>✓ Transparent Pricing</span>
              <span>✓ Privacy Focused</span>
              <span>✓ Personal Support</span>
            </div>
          </div>

          {/* Hero Card */}
          <div className="mx-auto w-full max-w-md">
            <div className="rounded-3xl border border-white/20 bg-white p-7 shadow-2xl md:p-9">
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-slate-500">CREDIT REPORT SERVICE</span>
                <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700">
                  PERSONAL SERVICE
                </span>
              </div>

              <div className="mt-8">
                <div className="text-sm font-medium text-slate-500">One-time service price</div>
                <div className="mt-2 text-6xl font-extrabold tracking-tight text-[#102b50]">
                  $29<span className="text-2xl">.00</span>
                </div>
                <div className="mt-2 text-sm text-slate-500">USD · One-time payment</div>
              </div>

              <div className="my-8 h-px bg-slate-200" />

              <div className="space-y-4">
                {[
                  "Personal report request assistance",
                  "Secure customer information process",
                  "Authorization-based processing",
                  "Secure report delivery when available",
                  "Customer support"
                ].map((item) => (
                  <div key={item} className="flex items-start gap-3 text-sm font-medium text-slate-700">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-xs text-emerald-700">✓</span>
                    {item}
                  </div>
                ))}
              </div>

              <a href="#pricing" className="mt-9 block rounded-xl bg-blue-600 py-4 text-center font-bold text-white hover:bg-blue-700">
                View Service Details
              </a>

              <p className="mt-4 text-center text-xs text-slate-400">
                Service availability is subject to verification and provider requirements.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Strip */}
      <section className="border-b border-slate-200 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-5 py-8 text-center md:grid-cols-4">
          {[
            ["🔐", "Privacy Focused"],
            ["📋", "Clear Process"],
            ["💳", "Transparent Pricing"],
            ["🤝", "Customer Support"]
          ].map(([icon, title]) => (
            <div key={title} className="flex items-center justify-center gap-3">
              <span className="text-2xl">{icon}</span>
              <span className="text-sm font-bold text-slate-700">{title}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="services" className="mx-auto max-w-7xl px-5 py-24">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-[3px] text-blue-600">
            Our Services
          </span>
          <h2 className="mt-4 text-3xl font-extrabold text-[#102b50] md:text-4xl">
            A Simpler Credit Report Experience
          </h2>
          <p className="mt-4 leading-7 text-slate-500">
            A straightforward process designed to help customers request and receive their personal credit reports.
          </p>
        </div>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature) => (
            <div key={feature.title} className="rounded-2xl border border-slate-200 bg-white p-7 transition hover:-translate-y-1 hover:shadow-xl">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-3xl">
                {feature.icon}
              </div>
              <h3 className="mt-6 text-lg font-bold text-[#102b50]">{feature.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-500">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="bg-[#102b50] py-24 text-white">
        <div className="mx-auto max-w-7xl px-5">
          <div className="text-center">
            <span className="text-xs font-bold uppercase tracking-[3px] text-cyan-300">
              Simple Process
            </span>
            <h2 className="mt-4 text-3xl font-extrabold md:text-4xl">
              How It Works
            </h2>
            <p className="mt-4 text-slate-300">
              Four simple steps to submit your credit report request.
            </p>
          </div>

          <div className="mt-16 grid gap-10 md:grid-cols-4">
            {steps.map(([number, title, description]) => (
              <div key={number} className="relative">
                <div className="text-5xl font-extrabold text-cyan-400/40">{number}</div>
                <h3 className="mt-5 text-lg font-bold">{title}</h3>
                <p className="mt-3 text-sm leading-7 text-slate-300">{description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="mx-auto max-w-7xl px-5 py-24">
        <div className="mx-auto max-w-xl text-center">
          <span className="text-xs font-bold uppercase tracking-[3px] text-blue-600">
            Simple Pricing
          </span>
          <h2 className="mt-4 text-3xl font-extrabold text-[#102b50] md:text-4xl">
            One Service. One Clear Price.
          </h2>
        </div>

        <div className="mx-auto mt-12 max-w-md rounded-3xl border-2 border-blue-500 bg-white p-9 shadow-xl">
          <div className="text-center">
            <div className="text-sm font-bold uppercase tracking-widest text-blue-600">
              Credit Report Service
            </div>
            <div className="mt-5 text-6xl font-extrabold text-[#102b50]">$29.00</div>
            <div className="mt-2 text-sm text-slate-500">USD · One-time service fee</div>
          </div>

          <div className="my-8 h-px bg-slate-200" />

          <ul className="space-y-4 text-sm text-slate-600">
            <li>✓ Personal report request assistance</li>
            <li>✓ Authorization and verification process</li>
            <li>✓ Secure report delivery, subject to availability</li>
            <li>✓ Customer support</li>
          </ul>

          <CheckoutButton />
          <p className="mt-4 text-center text-xs leading-5 text-slate-400">
            No payment is collected on this demonstration page. Final service terms, provider details and applicable fees will be disclosed before checkout.
          </p>
        </div>
      </section>

      {/* Disclaimer */}
      <section className="border-y border-slate-200 bg-white py-12">
        <div className="mx-auto max-w-5xl px-5">
          <h3 className="font-bold text-[#102b50]">Important Service Information</h3>
          <p className="mt-3 text-sm leading-7 text-slate-500">
            This website provides credit report request assistance. It is not a credit bureau, consumer reporting agency or government agency. Credit scores and reports are provided only through properly authorized sources and applicable procedures. This service does not guarantee a particular credit score or report outcome. Provider identity, applicable terms and required disclosures will be presented before a customer completes a transaction.
          </p>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-[#0b1d35] py-14 text-white">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 md:grid-cols-3">
          <div>
            <div className="text-2xl font-extrabold">
              CREDIT<span className="text-blue-400">CHECK</span>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-7 text-slate-400">
              Professional credit report request assistance with a focus on privacy, transparency and customer support.
            </p>
          </div>

          <div>
            <h3 className="font-bold">Quick Links</h3>
            <div className="mt-5 flex flex-col gap-3 text-sm text-slate-400">
              <a href="#services" className="hover:text-white">Services</a>
              <a href="#how-it-works" className="hover:text-white">How It Works</a>
              <a href="#pricing" className="hover:text-white">Pricing</a>
            </div>
          </div>

          <div>
            <h3 className="font-bold">Contact Information</h3>
            <p className="mt-5 text-sm text-slate-400">
              Email: propertymanagement.us78@gmail.com
            </p>
            <p className="mt-3 text-sm text-slate-400">
              Phone: +1 270 770 5208
            </p>
          </div>
        </div>

        <div className="mx-auto mt-12 max-w-7xl border-t border-white/10 px-5 pt-7 text-center text-xs text-slate-500">
         © 2026 EstateNova. All rights reserved.
        </div>
      </footer>
    </main>
  );
}
