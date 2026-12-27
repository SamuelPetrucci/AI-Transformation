import ProductsCatalog from '@/components/ProductsCatalog'
import HowItWorks from '@/components/HowItWorks'
import Pricing from '@/components/Pricing'
import PageShell from '@/components/PageShell'
import { pageMetadata } from '@/lib/page-metadata'

export const metadata = pageMetadata('/pricing', 'Products and Pricing', 'Our product lines, what drives the price and how we work with you.')

export default function PricingPage() {
  return (
    <PageShell>
      <ProductsCatalog />
      <Pricing />
      <HowItWorks />
    </PageShell>
  )
}
