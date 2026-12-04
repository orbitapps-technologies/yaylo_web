import type { Metadata } from 'next'
import { Smartphone, Mail, Trash2, Clock } from 'lucide-react'
import { MailtoForm } from '@/components/mailto-form'
import { site } from '@/lib/site'

export const metadata: Metadata = {
  title: 'Account & Data Deletion',
  description:
    'How to delete your Yaylo - Men’s Social App account and all associated data, in-app or by email. Data is permanently deleted within 7 days.',
  alternates: { canonical: '/delete-account' },
}

const inAppSteps = [
  'Open Yaylo and go to Profile → Settings → Account → Delete Account.',
  'Review the permanent deletion summary, including automatic cancellation of any active Cashfree UPI AutoPay subscription.',
  'Type DELETE to confirm and tap Delete Permanently.',
  'Your profile, profile photos, settings, notification tokens, and identity link are permanently deleted, and you are signed out immediately.',
]

const deleted = [
  { title: 'Profile information', body: 'Name, display name, age, bio, interests, and preferences.' },
  { title: 'Photos', body: 'All private album photos, thumbnails, and photo access grants or shares.' },
  { title: 'Chats & messages', body: 'Every chat conversation and message you sent.' },
  { title: 'Location data', body: 'All stored approximate and precise location data.' },
  { title: 'Authentication record', body: 'Your Firebase Authentication (Google Sign-In) account record.' },
  { title: 'Matches & interactions', body: 'Likes, matches, and block lists linked to your account.' },
]

export default function DeleteAccountPage() {
  return (
    <div className="relative">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-72 bg-[radial-gradient(60%_100%_at_50%_0%,rgba(236,72,153,0.2),transparent)]"
      />
      <div className="relative mx-auto max-w-5xl px-4 pb-20 pt-14 sm:px-6 lg:px-8">
        <header className="max-w-3xl">
          <p className="text-sm font-medium text-brand-gradient">Google Play Data Safety</p>
          <h1 className="mt-3 font-heading text-4xl font-bold tracking-tight text-balance sm:text-5xl">
            Account &amp; Data Deletion
          </h1>
          <p className="mt-4 text-sm text-muted-foreground">
            Last updated: <time dateTime="2026-10-17">{site.lastUpdated}</time>
          </p>
          <p className="mt-6 leading-relaxed text-muted-foreground text-pretty">
            This page explains how users of <strong className="text-foreground">{site.appName}</strong>, developed by{' '}
            <strong className="text-foreground">{site.company}</strong>, can request deletion of their account and all
            associated data. You can delete your account inside the app or by contacting us.
          </p>
        </header>

        <div className="mt-8 flex items-center gap-3 rounded-2xl border border-border bg-card/60 p-4">
          <Clock className="size-5 shrink-0 text-orange-400" aria-hidden />
          <p className="text-sm text-muted-foreground">
            <strong className="text-foreground">All data is permanently deleted within 7 days</strong> of your request.
            Deletion is irreversible.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-2">
          <section aria-labelledby="in-app" className="rounded-2xl border border-border bg-card/60 p-6 sm:p-8">
            <span className="inline-flex size-11 items-center justify-center rounded-xl bg-brand-gradient">
              <Smartphone className="size-5 text-white" aria-hidden />
            </span>
            <h2 id="in-app" className="mt-5 font-heading text-xl font-semibold">
              Option 1: Delete inside the app
            </h2>
            <ol className="mt-5 flex flex-col gap-4">
              {inAppSteps.map((step, i) => (
                <li key={step} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
                  <span className="flex size-6 shrink-0 items-center justify-center rounded-full bg-white/10 text-xs font-semibold text-foreground">
                    {i + 1}
                  </span>
                  {step}
                </li>
              ))}
            </ol>
            <p className="mt-5 text-xs text-muted-foreground">
              If your session has expired, log out and sign in again before confirming deletion. Legally required
              billing/invoice records are retained as mandated by Indian tax law.
            </p>
          </section>

          <section aria-labelledby="by-email" className="rounded-2xl border border-border bg-card/60 p-6 sm:p-8">
            <span className="inline-flex size-11 items-center justify-center rounded-xl bg-brand-gradient">
              <Mail className="size-5 text-white" aria-hidden />
            </span>
            <h2 id="by-email" className="mt-5 font-heading text-xl font-semibold">
              Option 2: Request by email
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
              Uninstalled the app or can&apos;t sign in? Email{' '}
              <a href={`mailto:${site.email}?subject=Account%20Deletion%20Request`} className="text-pink-400 hover:underline">
                {site.email}
              </a>{' '}
              from your registered Google email with the subject &quot;Account Deletion Request&quot;, or use the form
              below.
            </p>
            <div className="mt-6">
              <MailtoForm
                fixedSubject="Account Deletion Request - Yaylo"
                submitLabel="Request account deletion"
                fields={[
                  { name: 'name', label: 'Full name', autoComplete: 'name', placeholder: 'Your name' },
                  {
                    name: 'email',
                    label: 'Registered Google email',
                    type: 'email',
                    autoComplete: 'email',
                    placeholder: 'you@gmail.com',
                  },
                  {
                    name: 'reason',
                    label: 'Reason (optional)',
                    type: 'textarea',
                    required: false,
                    placeholder: 'Tell us why you are leaving (optional)',
                  },
                ]}
              />
            </div>
          </section>
        </div>

        <section aria-labelledby="what-deleted" className="mt-14">
          <h2 id="what-deleted" className="flex items-center gap-2 font-heading text-2xl font-semibold">
            <Trash2 className="size-5 text-pink-400" aria-hidden />
            What data is deleted
          </h2>
          <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {deleted.map((d) => (
              <li key={d.title} className="rounded-xl border border-border bg-card/40 p-5">
                <h3 className="font-semibold text-foreground">{d.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">{d.body}</p>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="retention" className="mt-14 max-w-3xl">
          <h2 id="retention" className="font-heading text-2xl font-semibold">
            Data retention
          </h2>
          <div className="mt-4 flex flex-col gap-4 leading-relaxed text-muted-foreground">
            <p>
              Once a deletion request is received, all the data listed above is permanently wiped from Firebase
              Authentication, Supabase PostgreSQL, and Supabase Storage within <strong className="text-foreground">7 days</strong>.
              Messages and shared private photos you sent may disappear from other users&apos; chat views at the same time.
            </p>
            <p>
              We may retain minimal records only where required by Indian law (e.g., records of reported abuse,
              fraud-prevention logs, or Google Play transaction records required for tax compliance), after which they are
              also deleted. Active Google Play subscriptions must be cancelled separately in the Google Play Store.
            </p>
          </div>
        </section>
      </div>
    </div>
  )
}
