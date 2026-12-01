import Link from 'next/link'
import { Logo } from '@/components/logo'
import { navLinks, site } from '@/lib/site'

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-[#080a12]">
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.4fr_1fr_1fr] lg:px-8">
        <div className="flex flex-col gap-4">
          <Logo />
          <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">
            {site.appName} is an official product of {site.company}, {site.location}. Strictly for adults aged 18 and
            above.
          </p>
        </div>

        <nav aria-label="Legal">
          <h2 className="mb-4 text-sm font-semibold text-foreground">Legal</h2>
          <ul className="flex flex-col gap-2.5 text-sm">
            {navLinks
              .filter((l) => ['/privacy', '/terms', '/refund', '/delete-account'].includes(l.href))
              .map((link) => (
                <li key={link.href}>
                  <Link href={link.href} className="text-muted-foreground transition-colors hover:text-foreground">
                    {link.label}
                  </Link>
                </li>
              ))}
          </ul>
        </nav>

        <div>
          <h2 className="mb-4 text-sm font-semibold text-foreground">Support</h2>
          <ul className="flex flex-col gap-2.5 text-sm">
            <li>
              <Link href="/contact" className="text-muted-foreground transition-colors hover:text-foreground">
                Contact Us
              </Link>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="break-all text-muted-foreground transition-colors hover:text-foreground">
                {site.email}
              </a>
            </li>
            <li className="text-muted-foreground">{site.location}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-border">
        <p className="mx-auto max-w-7xl px-4 py-6 text-center text-xs leading-relaxed text-muted-foreground sm:px-6 lg:px-8">
          © 2026 {site.company}. All rights reserved. | Contact:{' '}
          <a href={`mailto:${site.email}`} className="text-foreground hover:underline">
            {site.email}
          </a>
        </p>
      </div>
    </footer>
  )
}
