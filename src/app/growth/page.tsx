import LeadData from '@/components/LeadData'
import ContentEngine from '@/components/ContentEngine'
import PageShell from '@/components/PageShell'
import { pageMetadata } from '@/lib/page-metadata'

export const metadata = pageMetadata('/growth', 'Lead Search and Content Engine', 'AI agents that find and organize leads, map your sales days and prepare social posts that you approve.')

export default function GrowthPage() {
  return (
    <PageShell>
      <LeadData />
      <ContentEngine />
    </PageShell>
  )
}
