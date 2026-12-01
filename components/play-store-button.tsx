import { site } from '@/lib/site'

export function PlayStoreButton() {
  return (
    <a
      href={site.playStoreUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="group inline-flex items-center gap-3 rounded-2xl bg-white px-5 py-3 text-[#0B0D17] shadow-[0_10px_40px_-10px_rgba(236,72,153,0.6)] transition-transform hover:-translate-y-0.5"
    >
      <svg viewBox="0 0 24 24" className="size-7" aria-hidden>
        <path fill="#34A853" d="M3.6 1.8 13.8 12 3.6 22.2c-.4-.2-.6-.7-.6-1.2V3c0-.5.2-1 .6-1.2Z" />
        <path fill="#FBBC04" d="m17.2 8.6-3.4 3.4 3.4 3.4 3.9-2.2c.9-.5.9-1.9 0-2.4l-3.9-2.2Z" />
        <path fill="#4285F4" d="M3.6 22.2 13.8 12l3.4 3.4L5.3 22.1c-.6.3-1.2.3-1.7.1Z" />
        <path fill="#EA4335" d="M3.6 1.8c.5-.2 1.1-.2 1.7.1l11.9 6.7-3.4 3.4L3.6 1.8Z" />
      </svg>
      <span className="flex flex-col leading-tight">
        <span className="text-[10px] font-medium uppercase tracking-wider opacity-70">Get it on</span>
        <span className="text-lg font-semibold">Google Play</span>
      </span>
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  )
}
