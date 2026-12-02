import { InstallFallback } from '@/components/install-fallback'

export default async function PremiumFallbackPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>
}) {
  const params = await searchParams
  return (
    <InstallFallback
      title="Yaylo Plus"
      subtitle="Install Yaylo on Google Play to unlock Yaylo Plus features."
      destination="premium"
      searchParams={params}
    />
  )
}
