import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getAllCaseStudies, type CaseStudyCategory } from "@/lib/work";

export const metadata: Metadata = {
  title: "Selected Work",
  description:
    "Case studies across UI/UX design, frontend, backend, mobile app, and game development.",
};

const CATEGORIES: ("All" | CaseStudyCategory)[] = [
  "All",
  "UI/UX Design",
  "Frontend Development",
  "Backend Development",
  "Mobile App Development",
  "Game Development",
];

interface WorkPageProps {
  searchParams: Promise<{ category?: string }>;
}

async function WorkCatalog({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  const allStudies = await getAllCaseStudies();

  const activeCategory = CATEGORIES.includes(
    category as "All" | CaseStudyCategory
  )
    ? (category as "All" | CaseStudyCategory)
    : "All";

  const filteredStudies =
    activeCategory === "All"
      ? allStudies
      : allStudies.filter((item) => item.category === activeCategory);

  return (
    <>
      <nav aria-label="Filter case studies by discipline" className="mb-10">
        <ul className="flex flex-wrap gap-2.5">
          {CATEGORIES.map((cat) => {
            const isSelected = activeCategory === cat;
            const href =
              cat === "All"
                ? "/work"
                : `/work?category=${encodeURIComponent(cat)}`;

            return (
              <li key={cat}>
                <Link
                  href={href}
                  aria-current={isSelected ? "page" : undefined}
                  className={`inline-flex rounded-full px-4 py-2 text-sm font-semibold transition-colors ${
                    isSelected
                      ? "bg-accent text-accent-fg ring-1 ring-gold/60"
                      : "glass-card text-muted hover:border-gold hover:text-ink"
                  }`}
                >
                  {cat}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {filteredStudies.length === 0 ? (
        <div className="glass-card rounded-2xl p-8 text-center">
          <p className="text-base font-medium text-ink">
            No case studies found in this discipline.
          </p>
          <Link
            href="/work"
            className="mt-4 inline-flex text-sm font-semibold text-accent-text hover:underline"
          >
            View all work
          </Link>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2">
          {filteredStudies.map((study) => (
            <article
              key={study.slug}
              className="glass-card flex flex-col justify-between rounded-2xl p-6 transition-colors hover:border-gold sm:p-8"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full border border-gold/40 bg-accent-soft px-3 py-1 text-xs font-medium text-accent-text">
                    {study.category}
                  </span>
                  <span className="text-xs font-medium text-muted">
                    {study.client} · {study.year}
                  </span>
                </div>

                <h2 className="mt-4 font-display text-2xl font-semibold text-ink">
                  <Link
                    href={`/work/${study.slug}`}
                    className="hover:text-accent-text hover:underline"
                  >
                    {study.title}
                  </Link>
                </h2>

                <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                  {study.summary}
                </p>
              </div>

              <div className="mt-6 border-t border-border pt-5">
                <p className="text-sm font-semibold text-ink">{study.impact}</p>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-2">
                    {study.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-border bg-paper/70 px-2.5 py-1 text-xs font-medium text-muted"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <Link
                    href={`/work/${study.slug}`}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-ink hover:text-accent-text"
                  >
                    Read case study
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </>
  );
}

function WorkGridSkeleton() {
  return (
    <div
      className="grid gap-6 md:grid-cols-2"
      aria-busy="true"
      aria-label="Loading case studies"
    >
      {[1, 2].map((item) => (
        <div
          key={item}
          className="glass-card h-64 animate-pulse rounded-2xl p-8"
        />
      ))}
    </div>
  );
}

export default function WorkPage({ searchParams }: WorkPageProps) {
  return (
    <>
      <section className="border-b border-border bg-surface backdrop-blur-md">
        <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-16 lg:px-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-accent-text">
            Selected Work
          </p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-semibold tracking-tight text-ink sm:text-5xl">
            Projects across all five studio disciplines.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            Filter by service area to explore UX workflows, web interfaces,
            backend APIs, mobile builds, and game systems.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-16 lg:px-8">
        <Suspense fallback={<WorkGridSkeleton />}>
          <WorkCatalog searchParams={searchParams} />
        </Suspense>
      </section>
    </>
  );
}