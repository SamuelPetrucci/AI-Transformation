import { Facebook, Instagram, Linkedin, Youtube, type LucideIcon } from 'lucide-react'
import { SOCIAL_LINKS, type SocialId } from '@/config/social'

const ICONS: Record<SocialId, LucideIcon> = {
  instagram: Instagram,
  youtube: Youtube,
  facebook: Facebook,
  linkedin: Linkedin,
}

export default function SocialLinks({ className = '' }: { className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-3 ${className}`}>
      {SOCIAL_LINKS.map(({ id, label, href }) => {
        const Icon = ICONS[id]
        return (
          <li key={id}>
            <a
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${label} (opens in a new tab)`}
              className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[var(--line)] text-ink-soft transition-colors hover:border-signal hover:text-signal focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-signal"
            >
              <Icon aria-hidden="true" className="h-5 w-5" />
            </a>
          </li>
        )
      })}
    </ul>
  )
}
