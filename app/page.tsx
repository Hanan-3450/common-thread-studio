import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { FaqAccordion } from "@/components/FaqAccordion";
import { faqs, featuredWork, services } from "@/lib/site-data";

export default function HomePage() {
  return (
    <>
      {/* Hero */}
      <section className="border-b border-border">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
          <div className="max-w-3xl">
            <p className="inline-flex items-center gap-2 rounded-full border border-gold/50 bg-accent-soft px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-accent-text">
              Common Thread Studio
            </p>

            <h1 className="mt-5 font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl lg:text-6xl">
              Design, software, mobile apps, and games built to ship.
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
              We partner with teams across UI/UX design, frontend and backend
              engineering, mobile apps, and game development to launch reliable
              digital products.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href="/work"
                className="inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-semibold text-accent-fg ring-1 ring-gold/60 transition-colors hover:bg-accent-hover"
              >
                Explore our work
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <Link
                href="/services"
                className="glass-card inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-ink transition-colors hover:border-gold"
              >
                All 5 disciplines
              </Link>
            </div>
          </div>

          {/* Studio Principles */}
          <div className="mt-12 grid gap-4 sm:grid-cols-3">
            <div className="glass-card rounded-2xl p-5">
              <p className="text-sm font-semibold text-ink">
                Design-first clarity
              </p>
              <p className="mt-1 text-sm text-muted">
                User flows, wireframes, and responsive screens designed before
                heavy engineering starts.
              </p>
            </div>
            <div className="glass-card rounded-2xl p-5">
              <p className="text-sm font-semibold text-ink">
                Full-stack & multi-platform
              </p>
              <p className="mt-1 text-sm text-muted">
                Connected web frontends, backend APIs, native-feeling mobile
                apps, and interactive games.
              </p>
            </div>
            <div className="glass-card rounded-2xl p-5">
              <p className="text-sm font-semibold text-ink">
                Verified quality
              </p>
              <p className="mt-1 text-sm text-muted">
                Tested across real mobile viewports, keyboards, accessibility
                tools, and frame budgets.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5 Disciplines Organized Grid */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
          <div>
            <p className="text-xs font-semibold uppercase tracking-widest text-accent-text">
              Disciplines
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-ink">
              Five specialized practices
            </h2>
          </div>
          <Link
            href="/services"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent-text hover:underline"
          >
            Full service breakdown
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => (
            <article
              key={service.id}
              className="glass-card flex flex-col justify-between rounded-2xl p-6 transition-colors hover:border-gold"
            >
              <div>
                <p className="text-xs font-medium text-muted">
                  {service.timeline}
                </p>
                <h3 className="mt-2 text-lg font-semibold text-ink">
                  {service.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-muted">
                  {service.summary}
                </p>

                <ul className="mt-5 space-y-2 border-t border-border pt-4">
                  {service.deliverables.slice(0, 3).map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm text-ink"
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

              <div className="mt-5 border-t border-border pt-4">
                <Link
                  href={`/work?category=${encodeURIComponent(service.category)}`}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent-text hover:underline"
                >
                  View {service.title} work
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Featured Case Studies */}
      <section className="border-y border-border bg-subtle/50">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-accent-text">
                Selected Work
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-ink">
                Featured case studies
              </h2>
            </div>
            <Link
              href="/work"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent-text hover:underline"
            >
              Browse all 5 disciplines
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {featuredWork.map((project) => (
              <article
                key={project.slug}
                className="glass-card flex flex-col justify-between rounded-2xl p-6 transition-colors hover:border-gold"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="rounded-full border border-gold/40 bg-accent-soft px-2.5 py-1 font-medium text-accent-text">
                      {project.category}
                    </span>
                    <span className="text-muted">{project.client}</span>
                  </div>

                  <h3 className="mt-4 text-lg font-semibold text-ink">
                    <Link
                      href={`/work/${project.slug}`}
                      className="hover:text-accent-text hover:underline"
                    >
                      {project.title}
                    </Link>
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-muted">
                    {project.summary}
                  </p>
                </div>

                <div className="mt-5 border-t border-border pt-4">
                  <p className="text-xs font-semibold text-ink">
                    {project.highlight}
                  </p>
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {project.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-border bg-paper/70 px-2 py-0.5 text-xs text-muted"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="mx-auto max-w-4xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-accent-text">
            FAQ
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-ink">
            Common questions
          </h2>
        </div>

        <FaqAccordion items={faqs} />
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6 lg:px-8">
        <div className="glass-card flex flex-col items-start justify-between gap-6 rounded-2xl border-gold/50 p-8 sm:flex-row sm:items-center sm:p-10">
          <div>
            <h2 className="font-display text-2xl font-semibold text-ink sm:text-3xl">
              Planning a product, app, or game?
            </h2>
            <p className="mt-2 text-sm text-muted sm:text-base">
              Pick a discipline, share your goals, and get a milestone plan
              within one business day.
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