import DronePropertyContent from '@/components/DronePropertyContent'
import PageShell from '@/components/PageShell'
import { pageMetadata } from '@/lib/page-metadata'

export const metadata = pageMetadata(
  '/drone',
  'Drone & Property Content',
  'Aerial photos and video for homes, job sites, and finished projects in southeastern Connecticut and Rhode Island—paired with your website and content engine.',
)

export default function DronePage() {
  return (
    <PageShell>
      <DronePropertyContent />
    </PageShell>
  )
}
