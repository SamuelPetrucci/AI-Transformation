import VoiceReceptionist from '@/components/VoiceReceptionist'
import PageShell from '@/components/PageShell'
import { pageMetadata } from '@/lib/page-metadata'

export const metadata = pageMetadata('/receptionist', 'AI Receptionist', 'A voice agent that answers your calls, books appointments and shows every call in a dashboard. Call our demo agent.')

export default function ReceptionistPage() {
  return (
    <PageShell>
      <VoiceReceptionist />
    </PageShell>
  )
}
