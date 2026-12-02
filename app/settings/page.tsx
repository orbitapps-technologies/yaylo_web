import { InstallFallback } from '@/components/install-fallback'

export default async function SettingsFallbackPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>
}) {
  const params = await searchParams
  return (
    <InstallFallback
      title="Yaylo Settings"
      subtitle="Install Yaylo on Google Play to manage your account and privacy settings."
      destination="settings"
      searchParams={params}
    />
  )
}
