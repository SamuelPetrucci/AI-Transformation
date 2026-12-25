/**
 * Official social profiles — the single source for on-page links and the
 * Organization `sameAs` schema. An entry with an empty `href` is hidden.
 */
const PROFILES = [
  {
    id: 'instagram',
    label: 'AI Transformation LLC on Instagram',
    href: 'https://www.instagram.com/ai_transformationllc/',
  },
  {
    id: 'youtube',
    label: 'AIT Labs on YouTube',
    href: 'https://www.youtube.com/@AITLabsStudio',
  },
  {
    id: 'facebook',
    label: 'AI Transformation LLC on Facebook',
    href: '',
  },
  {
    id: 'linkedin',
    label: 'AI Transformation LLC on LinkedIn',
    href: 'https://www.linkedin.com/company/ai-transformations/',
  },
] as const

export type SocialId = (typeof PROFILES)[number]['id']

export const SOCIAL_LINKS = PROFILES.filter((profile) => profile.href !== '')
