import Work from '@/components/Work'
import AutomationShowcase from '@/components/AutomationShowcase'
import PageShell from '@/components/PageShell'
import { pageMetadata } from '@/lib/page-metadata'

export const metadata = pageMetadata('/work', 'Our Work', 'Websites, dashboards and tools we have built, plus concept demos of AI automation.')

export default function WorkPage() {
  return (
    <PageShell>
      <Work />
      <AutomationShowcase />
    </PageShell>
  )
}
