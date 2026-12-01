import Image from 'next/image'
import { ShieldCheck } from 'lucide-react'
import { PlayStoreButton } from '@/components/play-store-button'

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -left-32 top-10 size-[28rem] rounded-full bg-brand-purple/25 blur-3xl" />
        <div className="absolute right-0 top-40 size-[24rem] rounded-full bg-brand-pink/20 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 size-[20rem] rounded-full bg-brand-orange/15 blur-3xl" />
      </div>

      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 pb-20 pt-16 sm:px-6 lg:grid-cols-2 lg:px-8 lg:pb-28 lg:pt-24">
        <div className="flex flex-col items-start gap-6">
          <span className="inline-flex items-center gap-2 rounded-full border border-border bg-white/5 px-3 py-1 text-xs text-muted-foreground">
            <span className="size-1.5 rounded-full bg-brand-gradient" aria-hidden />
            By OrbitApps Technologies LLP · 18+ only
          </span>
          <h1 className="font-heading text-5xl font-extrabold leading-[1.05] tracking-tight text-balance sm:text-6xl lg:text-7xl">
            Yaylo <span className="block text-brand-gradient">Men&apos;s Social App</span>
          </h1>
          <p className="max-w-xl text-lg leading-relaxed text-muted-foreground text-pretty sm:text-xl">
            Discover, Connect, and Chat with Men Nearby.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <PlayStoreButton />
            <p className="flex items-center gap-2 text-sm text-muted-foreground">
              <ShieldCheck className="size-4 text-pink-400" aria-hidden />
              Verified with Google Sign-In
            </p>
          </div>
        </div>

        <div className="relative">
          <div aria-hidden className="absolute inset-6 rounded-[2.5rem] bg-brand-gradient opacity-30 blur-3xl" />
          <Image
            src="/images/yaylo-app-preview.png"
            alt="Yaylo app screens showing nearby profiles and a real-time chat conversation"
            width={1024}
            height={1024}
            priority
            className="relative mx-auto w-full max-w-lg rounded-[2rem] border border-white/10"
          />
        </div>
      </div>
    </section>
  )
}
