import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { deliverySteps, services } from "@/lib/site-data";

export const metadata: Metadata = {
  title: "Services",
  description:
    "UI/UX design, frontend, backend, mobile app, and game development services organized by clear milestones.",
};

export default function ServicesPage() {
  return (
    <>
      <section className="border-b border-border bg-surface backdrop-blur-md">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-16 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-accent-text">
            Services
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
            Five focused teams under one roof.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            Hire us for a single discipline or combine UI/UX design, web
            engineering, mobile apps, and game development into one coordinated
            build.
          </p>

          {/* Quick Jump Links */}
          <nav aria-label="Jump to service" className="mt-8">
            <ul className="flex flex-wrap gap-2">
              {services.map((service) => (
                <li key={service.id}>
                  <a
                    href={`#${service.id}`}
                    className="glass-card inline-flex rounded-full px-3.5 py-1.5 text-xs font-semibold text-ink transition-colors hover:border-gold"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="space-y-6">
          {services.map((service, index) => (
            <article
              key={service.id}
              id={service.id}
              className="glass-card grid scroll-mt-24 gap-6 rounded-2xl p-6 sm:p-8 lg:grid-cols-12"
            >
              <div className="lg:col-span-5">
                <span className="text-xs font-semibold uppercase tracking-wider text-accent-text">
                  0{index + 1} · {service.timeline}
                </span>
                <h2 className="mt-2 font-display text-2xl font-semibold text-ink">
                  {service.title}
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-muted sm:text-base">
                  {service.summary}
                </p>

                <Link
                  href={`/work?category=${encodeURIComponent(service.category)}`}
                  className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-accent-text hover:underline"
                >
                  See {service.title} case study
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>

              <div className="lg:col-span-7 lg:border-l lg:border-border lg:pl-8">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-muted">
                  Deliverables
                </h3>
                <ul className="mt-3 grid gap-2.5 sm:grid-cols-2">
                  {service.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm leading-relaxed text-ink"
                    >
                      <Check
                        aria-hidden="true"
                        className="mt-0.5 h-4 w-4 shrink-0 text-accent-text"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="border-y border-border bg-subtle/50">
        <div className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-accent-text">
            Process
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-ink">
            How projects move to launch
          </h2>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {deliverySteps.map((item) => (
              <div key={item.step} className="glass-card rounded-2xl p-5">
                <span className="font-display text-xl font-semibold text-accent-text">
                  {item.step}
                </span>
                <h3 className="mt-2.5 text-base font-semibold text-ink">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="glass-card flex flex-col items-start justify-between gap-6 rounded-2xl p-8 sm:flex-row sm:items-center">
          <div>
            <h2 className="font-display text-2xl font-semibold text-ink">
              Have a project in mind?
            </h2>
            <p className="mt-1 text-sm text-muted">
              Tell us which discipline you need and your target launch date.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-accent-fg ring-1 ring-gold/60 transition-colors hover:bg-accent-hover"
          >
            Start a project
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}