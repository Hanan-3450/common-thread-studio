import Link from "next/link";
import { cacheLife } from "next/cache";

async function getCurrentYear() {
  "use cache";
  cacheLife("max");
  return new Date().getFullYear();
}

export async function Footer() {
  const year = await getCurrentYear();

  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-4">
          <div className="md:col-span-2">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 text-lg font-semibold text-ink"
            >
              <span
                aria-hidden="true"
                className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent text-sm font-bold text-white"
              >
                CT
              </span>
              <span>Common Thread Studio</span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted">
              A product design and frontend engineering studio building fast,
              accessible websites, dashboards, and customer portals.
            </p>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-ink">
              Explore
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-muted">
              <li>
                <Link href="/work" className="hover:text-ink">
                  Selected Work
                </Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-ink">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-ink">
                  Start a Project
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-ink">
              Contact
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-muted">
              <li>hello@commonthread.studio</li>
              <li>Remote · Worldwide (UTC+3)</li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 border-t border-border pt-6 text-xs text-muted sm:flex-row sm:items-center">
          <p>© {year} Common Thread Studio. All rights reserved.</p>
          <p>Built with Next.js, TypeScript & Tailwind CSS.</p>
        </div>
      </div>
    </footer>
  );
}