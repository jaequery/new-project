import { ArrowRightIcon } from "./icons";

export function CTA() {
  return (
    <section id="cta" className="scroll-mt-20">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8">
        <div className="relative overflow-hidden rounded-3xl border border-border bg-gradient-to-br from-accent to-fuchsia-600 px-6 py-14 text-center sm:px-12 sm:py-20">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-20 [background:radial-gradient(circle_at_30%_20%,white,transparent_40%)]"
          />
          <h2 className="relative text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Ready to ship faster?
          </h2>
          <p className="relative mx-auto mt-4 max-w-xl text-pretty text-lg text-white/90">
            Join thousands of teams who plan, build, and launch in one place.
            Start free — no credit card required.
          </p>
          <div className="relative mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href="#"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-white px-6 py-3 text-base font-semibold text-accent shadow-sm transition-transform hover:-translate-y-0.5 sm:w-auto"
            >
              Get started free
              <ArrowRightIcon className="h-4 w-4" />
            </a>
            <a
              href="#features"
              className="inline-flex w-full items-center justify-center rounded-xl border border-white/40 px-6 py-3 text-base font-semibold text-white transition-colors hover:bg-white/10 sm:w-auto"
            >
              Talk to sales
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
