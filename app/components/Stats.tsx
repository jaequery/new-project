const stats = [
  { value: "12,000+", label: "Teams onboarded" },
  { value: "99.99%", label: "Uptime SLA" },
  { value: "40%", label: "Faster cycle time" },
  { value: "4.9/5", label: "Average rating" },
];

export function Stats() {
  return (
    <section className="border-y border-border bg-surface">
      <div className="mx-auto max-w-6xl px-5 py-14 sm:px-8">
        <dl className="grid grid-cols-2 gap-8 text-center md:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label}>
              <dt className="sr-only">{stat.label}</dt>
              <dd>
                <div className="text-3xl font-bold tracking-tight sm:text-4xl">
                  {stat.value}
                </div>
                <div className="mt-1 text-sm text-muted">{stat.label}</div>
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
