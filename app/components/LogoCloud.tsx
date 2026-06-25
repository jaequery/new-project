const companies = ["Acme", "Globex", "Initech", "Umbra", "Hooli", "Stark"];

export function LogoCloud() {
  return (
    <section className="border-y border-border bg-surface">
      <div className="mx-auto max-w-6xl px-5 py-10 sm:px-8">
        <p className="text-center text-xs font-medium uppercase tracking-widest text-muted">
          Trusted by teams at fast-growing companies
        </p>
        <div className="mt-7 grid grid-cols-2 items-center gap-6 sm:grid-cols-3 md:grid-cols-6">
          {companies.map((name) => (
            <div
              key={name}
              className="text-center text-lg font-semibold tracking-tight text-muted/70 grayscale transition-colors hover:text-foreground"
            >
              {name}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
