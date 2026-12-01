import Image from 'next/image'
import Link from 'next/link'

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2.5 rounded-md" aria-label="Yaylo home">
      <span className="relative size-9 overflow-hidden rounded-xl ring-1 ring-white/10">
        <Image src="/images/yaylo-logo.png" alt="" fill sizes="36px" className="scale-[1.3] object-cover" priority />
      </span>
      <span className="font-heading text-lg font-bold tracking-tight">Yaylo</span>
    </Link>
  )
}
