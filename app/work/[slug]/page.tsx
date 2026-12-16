import { Suspense } from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { mdxComponents } from "@/components/MdxComponents";
import { getAllCaseStudies, getCaseStudyBySlug } from "@/lib/work";

interface CaseStudyPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  const studies = await getAllCaseStudies();
  return studies.map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({
  params,
}: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const study = await getCaseStudyBySlug(slug);

  if (!study) {
    return { title: "Case Study Not Found" };
  }

  return {
    title: study.title,
    description: study.summary,
    openGraph: {
      title: `${study.title} | Common Thread Studio`,
      description: study.summary,
      type: "article",
    },
  };
}

async function CaseStudyArticle({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = await getCaseStudyBySlug(slug);

  if (!study) {
    notFound();
  }

  return (
    <>
      <header className="border-b border-border bg-surface backdrop-blur-md">
        <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 md:py-16 lg:px-8">
          <Link
            href="/work"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-muted hover:text-ink"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Back to all work
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <span className="rounded-full border border-gold/40 bg-accent-soft px-3 py-1 text-xs font-medium text-accent-text">
              {study.category}
            </span>
            <span className="text-sm text-muted">
              {study.client} · {study.year} · {study.timeline}
            </span>
          </div>

          <h1 className="mt-4 font-display text-3xl font-semibold tracking-tight text-ink sm:text-5xl">
            {study.title}
          </h1>

          <p className="mt-4 text-lg leading-relaxed text-muted">
            {study.summary}
          </p>

          <div className="mt-6 flex flex-wrap gap-2">
            {study.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-border bg-paper/70 px-3 py-1 text-xs font-medium text-ink"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </header>

      <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 md:py-16">
        <MDXRemote source={study.content} components={mdxComponents} />

        <div className="glass-card mt-14 flex flex-col items-start justify-between gap-6 rounded-2xl p-6 sm:flex-row sm:items-center sm:p-8">
          <div>
            <h2 className="font-display text-2xl font-semibold text-ink">
              Building something similar?
            </h2>
            <p className="mt-1 text-sm text-muted">
              Share your timeline or Figma link for a clear milestone estimate.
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
      </article>
    </>
  );
}

export default function CaseStudyPage({ params }: CaseStudyPageProps) {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
          <div className="glass-card h-10 w-48 animate-pulse rounded" />
          <div className="glass-card mt-6 h-64 animate-pulse rounded-2xl" />
        </div>
      }
    >
      <CaseStudyArticle params={params} />
    </Suspense>
  );
}