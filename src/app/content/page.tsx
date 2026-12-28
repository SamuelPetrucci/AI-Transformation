import ContentServices from '@/components/ContentServices'
import ContentEngine from '@/components/ContentEngine'
import PageShell from '@/components/PageShell'
import { pageMetadata } from '@/lib/page-metadata'

export const metadata = pageMetadata('/content', 'Content and Ad Management', 'Social media content shooting, an AI content engine you approve, and ad management for Google, Facebook, Instagram and YouTube.')

export default function ContentPage() {
  return (
    <PageShell>
      <ContentServices />
      <ContentEngine />
    </PageShell>
  )
}
