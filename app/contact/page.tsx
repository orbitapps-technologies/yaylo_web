import type { Metadata } from 'next'
import { Building2, MapPin, Mail, ShieldCheck } from 'lucide-react'
import { MailtoForm } from '@/components/mailto-form'
import { site } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Contact Us',
  description:
    'Contact OrbitApps Technologies LLP for Yaylo - Men’s Social App support and grievance redressal. Email lookzonsupport@gmail.com.',
  alternates: { canonical: '/contact' },
}

const details = [
  { icon: Building2, label: 'Company', value: site.company },
  { icon: MapPin, label: 'Location', value: site.location },
  {
    icon: Mail,
    label: 'Support & Grievance Officer',
    value: site.email,
    href: `mailto:${site.email}`,
  },
]

export default function ContactPage() {
  return (
    <div className="relative">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-[radial-gradient(60%_100%_at_50%_0%,rgba(249,115,22,0.18),transparent)]"
      />
      <div className="relative mx-auto grid max-w-6xl gap-12 px-4 pb-20 pt-14 sm:px-6 lg:grid-cols-[1fr_1.2fr] lg:px-8">
        <div>
          <p className="text-sm font-medium text-brand-gradient">Support</p>
          <h1 className="mt-3 font-heading text-4xl font-bold tracking-tight text-balance sm:text-5xl">Contact Us</h1>
          <p className="mt-6 leading-relaxed text-muted-foreground text-pretty">
            Need help with {site.appName}, want to report a safety concern, or raise a grievance? Reach out to our team
            and we&apos;ll get back to you as soon as possible.
          </p>

          <ul className="mt-10 flex flex-col gap-4">
            {details.map(({ icon: Icon, label, value, href }) => (
              <li key={label} className="flex items-start gap-4 rounded-2xl border border-border bg-card/60 p-5">
                <span className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl bg-brand-gradient">
                  <Icon className="size-5 text-white" aria-hidden />
                </span>
                <div className="min-w-0">
                  <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">{label}</p>
                  {href ? (
                    <a href={href} className="mt-1 block break-all font-medium text-foreground hover:text-pink-400">
                      {value}
                    </a>
                  ) : (
                    <p className="mt-1 font-medium text-foreground">{value}</p>
                  )}
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-6 flex gap-3 rounded-2xl border border-border bg-white/[0.03] p-5 text-sm leading-relaxed text-muted-foreground">
            <ShieldCheck className="mt-0.5 size-5 shrink-0 text-pink-400" aria-hidden />
            <p>
              <strong className="text-foreground">Grievance redressal:</strong> In accordance with the Information
              Technology Act, 2000 and its rules, grievances are acknowledged within 24 hours and resolved within 15 days.
            </p>
          </div>
        </div>

        <section aria-labelledby="form-heading" className="rounded-3xl border border-border bg-card/70 p-6 sm:p-8">
          <h2 id="form-heading" className="font-heading text-2xl font-semibold">
            Send us a message
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">All fields are required.</p>
          <div className="mt-6">
            <MailtoForm
              subjectField="subject"
              submitLabel="Send message"
              fields={[
                { name: 'name', label: 'Name', autoComplete: 'name', placeholder: 'Your full name' },
                { name: 'email', label: 'Email', type: 'email', autoComplete: 'email', placeholder: 'you@example.com' },
                { name: 'subject', label: 'Subject', placeholder: 'How can we help?' },
                { name: 'message', label: 'Message', type: 'textarea', placeholder: 'Describe your question or issue...' },
              ]}
            />
          </div>
        </section>
      </div>
    </div>
  )
}
