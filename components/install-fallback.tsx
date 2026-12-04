import Link from 'next/link'

const PLAY_STORE_BASE =
  'https://play.google.com/store/apps/details?id=com.orbitappstechnologies.yaylo_app'

const ALLOWED_CAMPAIGN_KEYS = [
  'utm_source',
  'utm_medium',
  'utm_campaign',
  'utm_content',
  'utm_term',
  'campaign_id',
  'adset_id',
  'ad_id',
] as const
const ALLOWED_DESTINATIONS = new Set(['home', 'premium', 'settings'])
const META_DYNAMIC_TOKEN_RE = /^\{\{(campaign|adset|ad)\.id\}\}$/

function buildPlayStoreUrl(
  destination?: string,
  searchParams?: Record<string, string | string[] | undefined>,
): string {
  const refParts: string[] = []
  const rawDest =
    destination ??
    (searchParams && (Array.isArray(searchParams.dest) ? searchParams.dest[0] : searchParams.dest))
  if (rawDest && ALLOWED_DESTINATIONS.has(rawDest)) {
    refParts.push(`dest=${rawDest}`)
  }
  if (searchParams) {
    for (const key of ALLOWED_CAMPAIGN_KEYS) {
      const raw = searchParams[key]
      const val = (Array.isArray(raw) ? raw[0] : raw)?.trim()
      if (
        val &&
        (/^[a-zA-Z0-9._-]{1,64}$/.test(val) || META_DYNAMIC_TOKEN_RE.test(val))
      ) {
        refParts.push(`${key}=${val}`)
      }
    }
  }
  if (refParts.length === 0) return PLAY_STORE_BASE
  return `${PLAY_STORE_BASE}&referrer=${encodeURIComponent(refParts.join('&'))}`
}

export function InstallFallback({
  title = 'Get Yaylo on Android',
  subtitle = 'Install the official Yaylo app from Google Play to continue.',
  destination,
  searchParams,
}: {
  title?: string
  subtitle?: string
  destination?: 'home' | 'premium' | 'settings'
  searchParams?: Record<string, string | string[] | undefined>
}) {
  const playUrl = buildPlayStoreUrl(destination, searchParams)

  return (
    <main className="flex min-h-[75vh] items-center justify-center px-4 py-16 sm:px-6">
      <div className="relative w-full max-w-md overflow-hidden rounded-3xl bg-brand-gradient p-px">
        <div className="relative flex flex-col items-center gap-6 rounded-[calc(1.5rem-1px)] bg-[#0f1120] px-6 py-12 text-center sm:px-10">
          <div
            aria-hidden
            className="absolute inset-0 bg-[radial-gradient(60%_70%_at_50%_0%,rgba(236,72,153,0.22),transparent)]"
          />
          <h1 className="relative font-heading text-3xl font-bold tracking-tight text-balance">
            {title}
          </h1>
          <p className="relative text-sm text-muted-foreground text-pretty">
            {subtitle}
          </p>
          <a
            href={playUrl}
            rel="noopener noreferrer"
            className="relative inline-flex w-full items-center justify-center rounded-xl bg-brand-gradient px-6 py-3.5 text-sm font-semibold text-white shadow-lg transition hover:opacity-95"
          >
            Get it on Google Play
          </a>
          <p className="relative text-xs text-muted-foreground">
            Strictly 18+. By continuing you agree to our{' '}
            <Link href="/terms" className="text-foreground underline underline-offset-4">
              Terms
            </Link>{' '}
            and{' '}
            <Link href="/privacy" className="text-foreground underline underline-offset-4">
              Privacy Policy
            </Link>
            .
          </p>
        </div>
      </div>
    </main>
  )
}
