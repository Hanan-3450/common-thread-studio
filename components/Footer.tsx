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
    <footer className="border-t border-border bg-surface backdrop-blur-xl">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
          <div className="max-w-sm">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 text-base font-semibold text-ink"
            >
              <span
                aria-hidden="true"
                className="flex h-7 w-7 items-center justify-center rounded-md bg-accent text-xs font-bold text-accent-fg ring-1 ring-gold/60"
              >
                CT
              </span>
              <span>Common Thread Studio</span>
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              UI/UX design, web engineering, mobile apps, and games crafted for
              teams worldwide.
            </p>
          </div>

          <div className="flex flex-wrap gap-12 text-sm">
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-wider text-ink">
                Pages
              </h2>
              <ul className="mt-3 space-y-2 text-muted">
                <li>
                  <Link href="/work" className="hover:text-ink">
                    Work
                  </Link>
                </li>
                <li>
                  <Link href="/services" className="hover:text-ink">
                    Services
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-ink">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h2 className="text-xs font-semibold uppercase tracking-wider text-ink">
                Contact
              </h2>
              <ul className="mt-3 space-y-2 text-muted">
                <li>hello@commonthread.studio</li>
                <li>Remote </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-border pt-6 text-xs text-muted">
          <p>© {year} Common Thread Studio. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}