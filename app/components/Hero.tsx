import { ArrowRightIcon, CheckIcon } from "./icons";

const highlights = ["No credit card required", "Free 14-day trial", "Cancel anytime"];

export function Hero() {
  return (
    <section id="top" className="relative overflow-hidden">
      {/* Decorative gradient backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute left-1/2 top-[-10rem] h-[32rem] w-[64rem] -translate-x-1/2 rounded-full bg-[radial-gradient(closest-side,color-mix(in_oklab,var(--color-accent)_28%,transparent),transparent)] blur-2xl" />
      </div>

      <div className="mx-auto max-w-6xl px-5 pt-20 pb-16 text-center sm:px-8 sm:pt-28">
        <a
          href="#features"
          className="animate-rise inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs font-medium text-muted"
        >
          <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent" />
          New: Automations 2.0 is here
          <ArrowRightIcon className="h-3.5 w-3.5" />
        </a>

        <h1 className="animate-rise mx-auto mt-6 max-w-3xl text-balance text-4xl font-bold tracking-tight sm:text-6xl">
          The workspace for{" "}
          <span className="bg-gradient-to-r from-accent to-fuchsia-500 bg-clip-text text-transparent">
            fast-moving teams
          </span>
        </h1>

        <p className="animate-rise mx-auto mt-6 max-w-xl text-pretty text-lg text-muted">
          Northwind brings planning, analytics, automation, and collaboration
          into one place — so your team can stop juggling tools and start
          shipping.
        </p>

        <div className="animate-rise mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <a
            href="#cta"
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-6 py-3 text-base font-semibold text-accent-foreground shadow-sm transition-transform hover:-translate-y-0.5 sm:w-auto"
          >
            Start for free
            <ArrowRightIcon className="h-4 w-4" />
          </a>
          <a
            href="#features"
            className="inline-flex w-full items-center justify-center rounded-xl border border-border bg-card px-6 py-3 text-base font-semibold transition-colors hover:bg-surface sm:w-auto"
          >
            Book a demo
          </a>
        </div>

        <ul className="animate-rise mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-muted">
          {highlights.map((item) => (
            <li key={item} className="inline-flex items-center gap-1.5">
              <CheckIcon className="h-4 w-4 text-accent" />
              {item}
            </li>
          ))}
        </ul>

        {/* Stylized product preview */}
        <div className="animate-rise mx-auto mt-16 max-w-4xl">
          <div className="rounded-2xl border border-border bg-card p-2 shadow-2xl shadow-black/5">
            <div className="rounded-xl border border-border bg-surface">
              <div className="flex items-center gap-1.5 border-b border-border px-4 py-3">
                <span className="h-3 w-3 rounded-full bg-red-400/80" />
                <span className="h-3 w-3 rounded-full bg-amber-400/80" />
                <span className="h-3 w-3 rounded-full bg-green-400/80" />
                <span className="ml-3 text-xs text-muted">
                  app.northwind.com/dashboard
                </span>
              </div>
              <div className="grid gap-4 p-5 sm:grid-cols-3">
                {[
                  { label: "Active projects", value: "24" },
                  { label: "Tasks shipped", value: "1,920" },
                  { label: "Cycle time", value: "2.1d" },
                ].map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-lg border border-border bg-card p-4 text-left"
                  >
                    <div className="text-2xl font-semibold">{stat.value}</div>
                    <div className="mt-1 text-xs text-muted">{stat.label}</div>
                  </div>
                ))}
                <div className="sm:col-span-3">
                  <div className="flex h-28 items-end gap-2 rounded-lg border border-border bg-card p-4">
                    {[40, 65, 50, 80, 60, 95, 75].map((h, i) => (
                      <div
                        key={i}
                        className="flex-1 rounded-t bg-gradient-to-t from-accent/40 to-accent"
                        style={{ height: `${h}%` }}
                      />
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
