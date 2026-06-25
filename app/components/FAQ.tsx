const faqs = [
  {
    q: "Do I need a credit card to start?",
    a: "No. You can create a workspace and explore every core feature on the free Starter plan without entering payment details.",
  },
  {
    q: "Can I import data from my current tools?",
    a: "Yes. Northwind imports from CSV and offers one-click migrations from the most popular project and analytics tools.",
  },
  {
    q: "Is my data secure?",
    a: "Absolutely. We are SOC 2 Type II compliant, encrypt data in transit and at rest, and offer SSO and granular role-based permissions.",
  },
  {
    q: "What happens when my trial ends?",
    a: "Your workspace stays intact. You can downgrade to the free plan at any time, and no data is ever deleted automatically.",
  },
];

export function FAQ() {
  return (
    <section id="faq" className="scroll-mt-20">
      <div className="mx-auto max-w-3xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-accent">
            FAQ
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            Frequently asked questions
          </h2>
        </div>

        <div className="mt-12 divide-y divide-border rounded-2xl border border-border bg-card">
          {faqs.map((item) => (
            <details key={item.q} className="group px-6 py-5">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left font-medium">
                {item.q}
                <span className="text-muted transition-transform group-open:rotate-45">
                  <svg
                    viewBox="0 0 24 24"
                    className="h-5 w-5"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    aria-hidden="true"
                  >
                    <path d="M12 5v14M5 12h14" />
                  </svg>
                </span>
              </summary>
              <p className="mt-3 text-sm leading-relaxed text-muted">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
