import Link from 'next/link'
import { PlayStoreButton } from '@/components/play-store-button'

export function DownloadCta() {
  return (
    <section aria-labelledby="cta-heading" className="px-4 pb-24 sm:px-6 lg:px-8">
      <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-brand-gradient p-px">
        <div className="relative flex flex-col items-center gap-6 rounded-[calc(1.5rem-1px)] bg-[#0f1120] px-6 py-16 text-center sm:px-12">
          <div aria-hidden className="absolute inset-0 bg-[radial-gradient(50%_80%_at_50%_0%,rgba(236,72,153,0.25),transparent)]" />
          <h2 id="cta-heading" className="relative font-heading text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Your next connection is <span className="text-brand-gradient">nearby</span>.
          </h2>
          <p className="relative max-w-xl text-muted-foreground text-pretty">
            Download Yaylo free on Google Play. Strictly for adults 18+. By signing up you agree to our{' '}
            <Link href="/terms" className="text-foreground underline underline-offset-4">
              Terms
            </Link>{' '}
            and{' '}
            <Link href="/privacy" className="text-foreground underline underline-offset-4">
              Privacy Policy
            </Link>
            .
          </p>
          <div className="relative">
            <PlayStoreButton />
          </div>
        </div>
      </div>
    </section>
  )
}
