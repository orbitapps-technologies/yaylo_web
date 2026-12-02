import { InstallFallback } from '@/components/install-fallback'

export default async function InstallPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>
}) {
  const params = await searchParams
  return <InstallFallback searchParams={params} />
}
