/**
 * Media slots for Drone & Property Content.
 * Clips marked `concept` are computer-generated previews and are labeled that way on the page.
 * To swap in real footage: replace `src` and `poster`, and delete `concept: true`.
 */
export type DroneMediaSlot = {
  id: string
  label: string
  type: 'image' | 'video'
  src: string
  poster?: string
  alt: string
  /** Generated preview, not footage of a real job */
  concept?: boolean
}

export const DRONE_MEDIA: {
  hero: DroneMediaSlot
  launch: DroneMediaSlot
  inspection: DroneMediaSlot
  gallery: readonly DroneMediaSlot[]
  crew: readonly DroneMediaSlot[]
} = {
  hero: {
    id: 'drone-hero',
    label: 'Waterfront home flyover',
    type: 'video',
    src: '/video/drone/home.mp4',
    poster: '/images/drone/home.jpg',
    alt: 'Generated aerial flyover of a shingled home beside the water',
    concept: true,
  },
  launch: {
    id: 'drone-launch',
    label: 'Takeoff',
    type: 'video',
    src: '/video/drone/launch.mp4',
    poster: '/images/drone/launch.jpg',
    alt: 'Generated clip of a small drone with guarded propellers rising in front of a house',
    concept: true,
  },
  inspection: {
    id: 'drone-inspection',
    label: 'Roof pass',
    type: 'video',
    src: '/video/drone/roof.mp4',
    poster: '/images/drone/roof.jpg',
    alt: 'Generated close pass over a shingle roof with a patch of missing shingles marked',
    concept: true,
  },
  gallery: [
    {
      id: 'drone-homes',
      label: 'Homes & listings',
      type: 'video',
      src: '/video/drone/home.mp4',
      poster: '/images/drone/home.jpg',
      alt: 'Generated aerial flyover of a shingled home beside the water',
      concept: true,
    },
    {
      id: 'drone-jobsites',
      label: 'Job sites & progress',
      type: 'video',
      src: '/video/drone/site.mp4',
      poster: '/images/drone/site.jpg',
      alt: 'Generated aerial orbit of a house in the framing stage',
      concept: true,
    },
  ],
  /**
   * Real clips of Sam launching and flying. The "On the job" section stays hidden
   * until there is at least one entry here. Example:
   * { id: 'sam-launch', label: 'Palm launch', type: 'video', src: '/video/drone/sam-launch.mp4', poster: '/images/drone/sam-launch.jpg', alt: 'Sam launching the drone from his palm' }
   */
  crew: [],
}
