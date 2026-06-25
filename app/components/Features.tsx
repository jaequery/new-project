import type { ComponentType, SVGProps } from "react";
import {
  ChartIcon,
  BoltIcon,
  UsersIcon,
  ShieldIcon,
  PuzzleIcon,
  GlobeIcon,
} from "./icons";

type Feature = {
  icon: ComponentType<SVGProps<SVGSVGElement>>;
  title: string;
  description: string;
};

const features: Feature[] = [
  {
    icon: ChartIcon,
    title: "Real-time analytics",
    description:
      "See how your team is performing with dashboards that update the moment work happens — no manual reporting.",
  },
  {
    icon: BoltIcon,
    title: "Powerful automations",
    description:
      "Trigger workflows on any event. Route tasks, send updates, and remove busywork with no-code rules.",
  },
  {
    icon: UsersIcon,
    title: "Built for collaboration",
    description:
      "Comments, mentions, and shared views keep everyone aligned without another status meeting.",
  },
  {
    icon: ShieldIcon,
    title: "Enterprise-grade security",
    description:
      "SSO, granular permissions, and SOC 2 Type II compliance keep your data protected at every layer.",
  },
  {
    icon: PuzzleIcon,
    title: "100+ integrations",
    description:
      "Connect the tools you already use — Slack, GitHub, Figma, and more — in just a couple of clicks.",
  },
  {
    icon: GlobeIcon,
    title: "Works everywhere",
    description:
      "A fast web app plus native mobile and desktop clients keep your team in sync across every device.",
  },
];

export function Features() {
  return (
    <section id="features" className="scroll-mt-20">
      <div className="mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-28">
        <div className="mx-auto max-w-2xl text-center">
          <span className="text-sm font-semibold uppercase tracking-widest text-accent">
            Features
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight sm:text-4xl">
            Everything your team needs to ship
          </h2>
          <p className="mt-4 text-lg text-muted">
            One workspace replaces the scattered tools that slow teams down.
          </p>
        </div>

        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features.map(({ icon: Icon, title, description }) => (
            <div
              key={title}
              className="group rounded-2xl border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:shadow-lg hover:shadow-black/5"
            >
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-accent/10 text-accent">
                <Icon className="h-6 w-6" />
              </div>
              <h3 className="mt-4 text-lg font-semibold">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
