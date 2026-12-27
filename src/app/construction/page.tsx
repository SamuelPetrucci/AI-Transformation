import ConstructionSuite from '@/components/ConstructionSuite'
import PageShell from '@/components/PageShell'
import { pageMetadata } from '@/lib/page-metadata'

export const metadata = pageMetadata('/construction', 'Construction Design and Operations', '3D house and garage design, drawings and cost planning, plus crew scheduling, timesheets and CRM setup for builders.')

export default function ConstructionPage() {
  return (
    <PageShell>
      <ConstructionSuite />
    </PageShell>
  )
}
