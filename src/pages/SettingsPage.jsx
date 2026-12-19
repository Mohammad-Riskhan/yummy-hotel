import { ErrorState } from '@/components/common/ErrorState'
import { LoadingState } from '@/components/common/LoadingState'
import { PageHeader } from '@/components/common/PageHeader'
import { SettingsForm } from '@/features/settings/components/SettingsForm'
import { useSettings } from '@/features/settings/hooks/useSettings'

export default function SettingsPage() {
  const settings = useSettings()
  return (
    <>
      <PageHeader title="Settings" description="Your restaurant details and selling rules." />
      {settings.isPending && <LoadingState />}
      {settings.isError && !settings.data && (
        <ErrorState message={settings.error.message} onRetry={settings.refetch} />
      )}
      {settings.data && <SettingsForm settings={settings.data} />}
    </>
  )
}
