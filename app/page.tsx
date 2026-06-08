export default function Home() {
  const faqs = [
    {
      q: "Which providers are supported?",
      a: "AWS, GCP, Azure, Stripe, Twilio, GitHub, and more. New providers added monthly."
    },
    {
      q: "How does zero-downtime rotation work?",
      a: "We generate the new key, update your services via webhooks, verify connectivity, then revoke the old key — all automatically."
    },
    {
      q: "Is my data secure?",
      a: "Keys are encrypted at rest with AES-256. We never store plaintext credentials and support bring-your-own-KMS."
    }
  ];

  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-[#58a6ff] text-xs font-semibold uppercase tracking-widest">
          Security Automation
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Rotate API keys automatically<br />
          <span className="text-[#58a6ff]">before they expire</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          API Key Vault monitors expiration dates across all your services and rotates credentials with zero downtime — so you never get locked out again.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold px-8 py-3 rounded-lg transition-colors text-base"
        >
          Start for $29/mo
        </a>
        <p className="mt-3 text-xs text-[#8b949e]">Cancel anytime. No credit card required to try.</p>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <div className="rounded-2xl border border-[#30363d] bg-[#161b22] p-8 text-center">
          <h2 className="text-xl font-bold text-white mb-1">Pro Plan</h2>
          <p className="text-[#8b949e] text-sm mb-6">Everything you need to stay secure</p>
          <div className="mb-6">
            <span className="text-5xl font-extrabold text-white">$29</span>
            <span className="text-[#8b949e] text-sm ml-1">/mo</span>
          </div>
          <ul className="text-left space-y-3 mb-8 text-sm">
            {[
              "Unlimited API key monitoring",
              "Automated rotation for 20+ providers",
              "Webhook & Slack notifications",
              "Audit log & compliance reports",
              "Zero-downtime key rotation",
              "Priority support"
            ].map((feature) => (
              <li key={feature} className="flex items-center gap-2">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span>{feature}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors text-sm"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Frequently Asked Questions</h2>
        <div className="space-y-4">
          {faqs.map(({ q, a }) => (
            <div key={q} className="rounded-xl border border-[#30363d] bg-[#161b22] p-6">
              <h3 className="font-semibold text-white mb-2">{q}</h3>
              <p className="text-[#8b949e] text-sm leading-relaxed">{a}</p>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-6 text-xs text-[#8b949e]">
        © {new Date().getFullYear()} API Key Vault. All rights reserved.
      </footer>
    </main>
  );
}
