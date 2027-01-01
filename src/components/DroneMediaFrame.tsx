import Image from 'next/image'
import type { DroneMediaSlot } from '@/config/drone-media'

type Props = {
  slot: DroneMediaSlot
  priority?: boolean
  className?: string
  sizes?: string
}

/** Renders a named drone media slot so real footage is a one-path swap. */
export default function DroneMediaFrame({
  slot,
  priority = false,
  className = '',
  sizes = '(min-width: 1024px) 720px, 100vw',
}: Props) {
  return (
    <figure className={`overflow-hidden rounded-3xl border border-[var(--line)] bg-white/40 ${className}`}>
      {slot.type === 'video' ? (
        <video
          className="aspect-[16/10] w-full object-cover"
          controls
          playsInline
          poster={slot.poster}
          aria-label={slot.alt}
        >
          <source src={slot.src} />
        </video>
      ) : (
        <Image
          src={slot.src}
          alt={slot.alt}
          width={1600}
          height={900}
          priority={priority}
          sizes={sizes}
          className="aspect-[16/10] w-full object-cover"
        />
      )}
      <figcaption className="border-t border-[var(--line)] px-4 py-2.5 font-mono text-[11px] uppercase tracking-[0.14em] text-ink-soft">
        {slot.label} · placeholder until real footage
      </figcaption>
    </figure>
  )
}
