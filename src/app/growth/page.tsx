import LeadData from '@/components/LeadData'
import PageShell from '@/components/PageShell'
import { pageMetadata } from '@/lib/page-metadata'

export const metadata = pageMetadata('/growth', 'Leads and Data', 'AI agents that find and organize leads and data, and map your sales days.')

export default function GrowthPage() {
  return (
    <PageShell>
      <LeadData />
    </PageShell>
  )
}
