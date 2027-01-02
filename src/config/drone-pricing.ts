/**
 * Editable package prices for Drone & Property Content.
 * Update amounts/copy here — the /drone page reads this config.
 */
export type DronePricingPackage = {
  id: string
  name: string
  /** Display price, e.g. "$199" or "$449/mo" */
  price: string
  /** One-time vs monthly billing note under the amount */
  cadence: 'one-time' | 'monthly'
  description: string
  cta: string
  recommended?: boolean
}

export const DRONE_PRICING: readonly DronePricingPackage[] = [
  {
    id: 'listing-aerials',
    name: 'Listing Aerials',
    price: '$199',
    cadence: 'one-time',
    description: '15–20 edited aerial photos of one property.',
    cta: 'Book Listing Aerials',
  },
  {
    id: 'listing-photo-video',
    name: 'Listing Photo + Video',
    price: '$349',
    cadence: 'one-time',
    description:
      'Aerial photos plus a 60–90 second edited flyover video, with a vertical cut for social.',
    cta: 'Book Photo + Video',
  },
  {
    id: 'builder-progress',
    name: 'Builder Progress',
    price: '$449/mo',
    cadence: 'monthly',
    description:
      'One flight a month per job site: progress photos, a short video, and clips ready to post.',
    cta: 'Start Progress Plan',
    recommended: true,
  },
  {
    id: 'full-content',
    name: 'Full Content Package',
    price: '$799/mo',
    cadence: 'monthly',
    description:
      'Two shoots a month, drone + ground footage edited into posts for your content engine.',
    cta: 'Start Full Package',
  },
] as const
