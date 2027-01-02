/**
 * Editable package prices for Drone & Property Content.
 * Update amounts/copy here — the /content/drone page reads this config.
 */
export type DronePricingPackage = {
  id: string
  name: string
  /** Display price, e.g. "$299" or "$649/mo" */
  price: string
  /** One-time vs monthly billing note */
  cadence: 'one-time' | 'monthly'
  description: string
  cta: string
  recommended?: boolean
}

export const DRONE_PRICING: readonly DronePricingPackage[] = [
  {
    id: 'listing-aerials',
    name: 'Listing Aerials',
    price: '$299',
    cadence: 'one-time',
    description: '15–20 edited aerial photos of one property.',
    cta: 'Book Listing Aerials',
  },
  {
    id: 'listing-photo-video',
    name: 'Listing Photo + Video',
    price: '$549',
    cadence: 'one-time',
    description:
      'Aerial photos plus a 60–90 second edited flyover video, with a vertical cut for social.',
    cta: 'Book Photo + Video',
  },
  {
    id: 'builder-progress',
    name: 'Builder Progress',
    price: '$649/mo',
    cadence: 'monthly',
    description:
      'One flight a month per job site: progress photos, a short video, and clips ready to post.',
    cta: 'Start Progress Plan',
    recommended: true,
  },
  {
    id: 'full-content',
    name: 'Full Content Package',
    price: '$1,199/mo',
    cadence: 'monthly',
    description:
      'Two shoots a month, drone + ground footage edited into posts for your content engine.',
    cta: 'Start Full Package',
  },
]

export type DroneInspection = {
  id: string
  name: string
  price: string
  description: string
}

/** Visual inspections: photos and video of condition, not a certified inspection. */
export const DRONE_INSPECTIONS: readonly DroneInspection[] = [
  {
    id: 'roof',
    name: 'Roof check',
    price: '$299',
    description: 'Shingles, flashing, vents, chimney and ridge, photographed up close without a ladder.',
  },
  {
    id: 'exterior',
    name: 'Full exterior',
    price: '$399',
    description: 'The roof plus gutters, siding, trim and upper windows on every side of the house.',
  },
  {
    id: 'storm',
    name: 'Storm damage photos',
    price: '$349',
    description: 'Dated photos of visible damage to share with your roofer or insurance company.',
  },
  {
    id: 'site',
    name: 'Job sites & larger buildings',
    price: 'Custom quote',
    description: 'Site conditions, hard-to-reach work and commercial roofs, priced by size.',
  },
]
