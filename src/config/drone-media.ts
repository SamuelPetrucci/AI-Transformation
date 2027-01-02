/**
 * Easy-to-swap media slots for Drone & Property Content.
 * Replace `src` (and optionally `type`) with real aerial stills or MP4s when ready.
 * Keep placeholders labeled so nothing reads as claimed client work.
 */
export type DroneMediaSlot = {
  id: string
  label: string
  type: 'image' | 'video'
  src: string
  poster?: string
  alt: string
}

export const DRONE_MEDIA = {
  hero: {
    id: 'drone-hero',
    label: 'Hero aerial frame',
    type: 'image',
    src: '/images/drone/hero-placeholder.svg',
    alt: 'Placeholder for aerial property footage — real drone stills will go here',
  },
  gallery: [
    {
      id: 'drone-homes',
      label: 'Homes & listings',
      type: 'image',
      src: '/images/drone/slot-homes.svg',
      alt: 'Placeholder slot for aerial photos of homes and properties',
    },
    {
      id: 'drone-jobsites',
      label: 'Job sites & progress',
      type: 'image',
      src: '/images/drone/slot-jobsites.svg',
      alt: 'Placeholder slot for builder progress and finished-project aerials',
    },
    {
      id: 'drone-walkthrough',
      label: 'Walkthrough / FPV',
      type: 'image',
      src: '/images/drone/slot-walkthrough.svg',
      alt: 'Placeholder slot for short-form and indoor flythrough-style video stills',
    },
  ],
} as const satisfies {
  hero: DroneMediaSlot
  gallery: readonly DroneMediaSlot[]
}
