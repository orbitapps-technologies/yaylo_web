'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Activity, BarChart3, Radio, ShieldCheck } from 'lucide-react'

const navItems = [
  { href: '/admin/realtime', label: 'Realtime & Product', icon: Activity },
  { href: '/admin/marketing', label: 'Marketing & ROAS', icon: BarChart3 },
  { href: '/admin/meta-events', label: 'Meta Event Monitor', icon: Radio },
]

export function AdminShell({
  title,
  subtitle,
  children,
}: {
  title: string
  subtitle: string
  children: React.ReactNode
}) {
  const pathname = usePathname()

  return (
    <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-8 sm:px-6 lg:flex-row lg:px-8">
      <aside className="w-full shrink-0 lg:w-56">
        <div className="rounded-2xl border border-border bg-card/60 p-3">
          <p className="px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-pink-400">
            Yaylo Analytics
          </p>
          <nav className="mt-1 flex flex-row gap-1 lg:flex-col">
            {navItems.map(({ href, label, icon: Icon }) => {
              const active = pathname === href
              return (
                <Link
                  key={href}
                  href={href}
                  className={`flex items-center gap-2.5 rounded-xl px-3 py-2 text-xs font-medium transition ${
                    active
                      ? 'bg-brand-gradient text-white shadow'
                      : 'text-muted-foreground hover:bg-white/5 hover:text-foreground'
                  }`}
                >
                  <Icon className="size-4 shrink-0" />
                  {label}
                </Link>
              )
            })}
          </nav>
          <div className="mt-4 hidden items-center gap-2 rounded-xl border border-border/60 bg-white/[0.02] px-3 py-2 text-[11px] text-muted-foreground lg:flex">
            <ShieldCheck className="size-4 shrink-0 text-emerald-400" />
            <span>Staff RBAC + Private Realtime</span>
          </div>
        </div>
      </aside>

      <div className="min-w-0 flex-1">
        <header className="border-b border-border pb-4">
          <h1 className="font-heading text-2xl font-bold sm:text-3xl">{title}</h1>
          <p className="mt-1 text-sm text-muted-foreground">{subtitle}</p>
        </header>
        {children}
      </div>
    </div>
  )
}
