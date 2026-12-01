import type { ReactNode } from 'react'
import { site } from '@/lib/site'

export type LegalSection = { id: string; title: string; content: ReactNode }

export function LegalPage({
  eyebrow,
  title,
  intro,
  sections,
  lastUpdated = { label: site.lastUpdated, dateTime: '2026-10-17' },
}: {
  eyebrow: string
  title: string
  intro: ReactNode
  sections: LegalSection[]
  lastUpdated?: { label: string; dateTime: string }
}) {
  return (
    <div className="relative">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-[radial-gradient(60%_100%_at_50%_0%,rgba(139,92,246,0.22),transparent)]"
      />
      <div className="relative mx-auto max-w-7xl px-4 pb-20 pt-14 sm:px-6 lg:px-8">
        <header className="mx-auto max-w-3xl text-center lg:mx-0 lg:text-left">
          <p className="text-sm font-medium text-brand-gradient">{eyebrow}</p>
          <h1 className="mt-3 font-heading text-4xl font-bold tracking-tight text-balance sm:text-5xl">{title}</h1>
          <p className="mt-4 text-sm text-muted-foreground">
            Last updated: <time dateTime={lastUpdated.dateTime}>{lastUpdated.label}</time>
          </p>
          <div className="mt-6 text-base leading-relaxed text-muted-foreground text-pretty">{intro}</div>
        </header>

        <div className="mt-12 grid gap-10 lg:grid-cols-[240px_1fr]">
          <nav aria-label="On this page" className="hidden lg:block">
            <div className="sticky top-24">
              <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-muted-foreground">On this page</p>
              <ol className="flex flex-col gap-2 border-l border-border text-sm">
                {sections.map((s, i) => (
                  <li key={s.id}>
                    <a
                      href={`#${s.id}`}
                      className="-ml-px block border-l border-transparent pl-4 text-muted-foreground transition-colors hover:border-brand-pink hover:text-foreground"
                    >
                      {i + 1}. {s.title}
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </nav>

          <article className="legal-content flex max-w-3xl flex-col gap-10">
            {sections.map((s, i) => (
              <section key={s.id} id={s.id} className="scroll-mt-24">
                <h2 className="font-heading text-xl font-semibold text-foreground sm:text-2xl">
                  <span className="mr-2 text-brand-gradient">{String(i + 1).padStart(2, '0')}</span>
                  {s.title}
                </h2>
                <div className="mt-4 flex flex-col gap-4 leading-relaxed text-muted-foreground [&_a]:text-pink-400 [&_a]:underline-offset-4 hover:[&_a]:underline [&_li]:pl-1 [&_ol]:list-decimal [&_ol]:space-y-2 [&_ol]:pl-6 [&_strong]:text-foreground [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6">
                  {s.content}
                </div>
              </section>
            ))}
          </article>
        </div>
      </div>
    </div>
  )
}

export function EmailLink() {
  return <a href={`mailto:${site.email}`}>{site.email}</a>
}
