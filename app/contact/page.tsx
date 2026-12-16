import type { Metadata } from "next";
import { Clock, Mail, ShieldCheck } from "lucide-react";
import { ContactForm } from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Start a Project",
  description:
    "Share your idea or brief for UI/UX design, frontend, backend, mobile app, or game development.",
};

export default function ContactPage() {
  return (
    <>
      <section className="border-b border-border bg-surface backdrop-blur-md">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-16 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-accent-text">
            Start a Project
          </p>
          <h1 className="mt-3 max-w-2xl font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
            Tell us what you’re building.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            Choose a discipline, share your goals or timeline below, and we
            reply within one business day with a clear milestone plan.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:py-16 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-7">
          <ContactForm />
        </div>

        <aside className="space-y-6 lg:col-span-5">
          <div className="glass-card rounded-2xl p-6 sm:p-8">
            <h2 className="font-display text-xl font-semibold text-ink">
              What happens next
            </h2>
            <ul className="mt-5 space-y-5">
              <li className="flex items-start gap-3">
                <Clock
                  aria-hidden="true"
                  className="mt-0.5 h-5 w-5 shrink-0 text-accent-text"
                />
                <div>
                  <p className="text-sm font-semibold text-ink">
                    1-business-day response
                  </p>
                  <p className="mt-1 text-sm text-muted">
                    We review your brief and follow up on any open questions.
                  </p>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <ShieldCheck
                  aria-hidden="true"
                  className="mt-0.5 h-5 w-5 shrink-0 text-accent-text"
                />
                <div>
                  <p className="text-sm font-semibold text-ink">
                    Clear milestone plan
                  </p>
                  <p className="mt-1 text-sm text-muted">
                    Fixed-scope delivery dates, preview builds, and structured QA
                    included.
                  </p>
                </div>
              </li>

              <li className="flex items-start gap-3">
                <Mail
                  aria-hidden="true"
                  className="mt-0.5 h-5 w-5 shrink-0 text-accent-text"
                />
                <div>
                  <p className="text-sm font-semibold text-ink">Direct email</p>
                  <p className="mt-1 text-sm text-muted">
                    hello@commonthread.studio
                  </p>
                </div>
              </li>
            </ul>
          </div>
        </aside>
      </section>
    </>
  );
}