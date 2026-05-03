export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold px-3 py-1 rounded-full mb-6 uppercase tracking-widest">
          Stripe Invoice Autopilot
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Auto-generate invoices from{" "}
          <span className="text-[#58a6ff]">Stripe payment metadata</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-xl mx-auto mb-8">
          Connect your Stripe account and get professional branded PDF invoices created automatically — parsed from payment descriptions, customer data, and metadata. Zero manual work.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg text-base transition-colors duration-150"
        >
          Start Autopilot — $15/mo
        </a>
        <p className="mt-4 text-sm text-[#8b949e]">No credit card required to try. Cancel anytime.</p>
      </section>

      {/* Features strip */}
      <section className="border-t border-b border-[#21262d] bg-[#161b22] py-10">
        <div className="max-w-4xl mx-auto px-6 grid grid-cols-1 sm:grid-cols-3 gap-8 text-center">
          <div>
            <div className="text-2xl font-bold text-[#58a6ff] mb-1">Webhook-driven</div>
            <div className="text-sm text-[#8b949e]">Invoices fire the moment a payment lands in Stripe</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-[#58a6ff] mb-1">Branded PDFs</div>
            <div className="text-sm text-[#8b949e]">Your logo, colors, and line items — pixel-perfect every time</div>
          </div>
          <div>
            <div className="text-2xl font-bold text-[#58a6ff] mb-1">Zero setup</div>
            <div className="text-sm text-[#8b949e]">Paste your Stripe webhook secret and you're live in 60 seconds</div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 py-20 text-center">
        <h2 className="text-2xl font-bold text-white mb-2">Simple, flat pricing</h2>
        <p className="text-[#8b949e] mb-8">One plan. Everything included.</p>
        <div className="bg-[#161b22] border border-[#30363d] rounded-2xl p-8">
          <div className="text-5xl font-extrabold text-white mb-1">$15</div>
          <div className="text-[#8b949e] mb-6">per month</div>
          <ul className="text-left space-y-3 mb-8 text-sm">
            {[
              "Unlimited PDF invoices",
              "Stripe webhook integration",
              "Custom branding & logo",
              "Auto line-item parsing",
              "Customer metadata mapping",
              "Email delivery of invoices"
            ].map((f) => (
              <li key={f} className="flex items-center gap-2">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span className="text-[#c9d1d9]">{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg text-base transition-colors duration-150"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-6">
          <div className="bg-[#161b22] border border-[#21262d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">How does it connect to Stripe?</h3>
            <p className="text-sm text-[#8b949e]">You add a webhook endpoint URL to your Stripe dashboard. Every payment event is securely forwarded to Invoice Autopilot, which parses the metadata and generates a PDF instantly.</p>
          </div>
          <div className="bg-[#161b22] border border-[#21262d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">What data is used to build the invoice?</h3>
            <p className="text-sm text-[#8b949e]">We read the payment description, customer name and email, metadata fields, line items from Stripe invoices, and any custom fields you configure — no manual entry needed.</p>
          </div>
          <div className="bg-[#161b22] border border-[#21262d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">Can I cancel anytime?</h3>
            <p className="text-sm text-[#8b949e]">Yes. Cancel from your billing portal at any time. Your subscription ends at the current billing period with no extra charges.</p>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-6 text-xs text-[#8b949e]">
        © {new Date().getFullYear()} Stripe Invoice Autopilot. All rights reserved.
      </footer>
    </main>
  );
}
