import type { ReactNode } from "react";

interface CalloutProps {
  label: string;
  value: string;
  note: string;
}

function Callout({ label, value, note }: CalloutProps) {
  return (
    <aside className="glass-card my-8 rounded-2xl border-l-4 border-l-gold p-6">
      <p className="text-xs font-semibold uppercase tracking-wider text-accent-text">
        {label}
      </p>
      <p className="mt-1 font-display text-3xl font-semibold text-ink">
        {value}
      </p>
      <p className="mt-2 text-sm leading-relaxed text-muted">{note}</p>
    </aside>
  );
}

export const mdxComponents = {
  Callout,
  h2: ({ children }: { children: ReactNode }) => (
    <h2 className="mt-10 font-display text-2xl font-semibold tracking-tight text-ink sm:text-3xl">
      {children}
    </h2>
  ),
  h3: ({ children }: { children: ReactNode }) => (
    <h3 className="mt-6 text-lg font-semibold text-ink">{children}</h3>
  ),
  p: ({ children }: { children: ReactNode }) => (
    <p className="mt-4 text-base leading-relaxed text-muted">{children}</p>
  ),
  ul: ({ children }: { children: ReactNode }) => (
    <ul className="mt-4 list-disc space-y-2.5 pl-6 text-base leading-relaxed text-muted">
      {children}
    </ul>
  ),
  li: ({ children }: { children: ReactNode }) => <li>{children}</li>,
  strong: ({ children }: { children: ReactNode }) => (
    <strong className="font-semibold text-ink">{children}</strong>
  ),
  code: ({ children }: { children: ReactNode }) => (
    <code className="rounded border border-border bg-surface px-1.5 py-0.5 font-mono text-sm text-accent-text">
      {children}
    </code>
  ),
};