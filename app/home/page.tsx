import { InstallFallback } from '@/components/install-fallback'

export default async function HomeFallbackPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>
}) {
  const params = await searchParams
  return (
    <InstallFallback
      title="Open Yaylo"
      subtitle="If Yaylo is not installed on your device, download it from Google Play to view nearby profiles."
      searchParams={params}
    />
  )
}
