'use client'

import Image from 'next/image'
import { useEffect, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'
import type { DroneMediaSlot } from '@/config/drone-media'

type Props = {
  slot: DroneMediaSlot
  priority?: boolean
  className?: string
  sizes?: string
}

/** Silent looping clip that plays only while on screen. Stays on its poster for reduced motion. */
function LoopingClip({ slot }: { slot: DroneMediaSlot }) {
  const video = useRef<HTMLVideoElement>(null)
  const pausedByUser = useRef(false)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const clip = video.current
    if (!clip || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) clip.pause()
        else if (!pausedByUser.current) void clip.play().catch(() => {})
      },
      { threshold: 0.25 },
    )
    observer.observe(clip)
    return () => observer.disconnect()
  }, [])

  const toggle = () => {
    const clip = video.current
    if (!clip) return
    pausedByUser.current = !clip.paused
    if (clip.paused) void clip.play().catch(() => {})
    else clip.pause()
  }

  return (
    <div className="relative">
      <video
        ref={video}
        className="aspect-[16/10] w-full object-cover"
        muted
        loop
        playsInline
        preload="none"
        poster={slot.poster}
        aria-label={slot.alt}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      >
        <source src={slot.src} type="video/mp4" />
      </video>
      <button
        type="button"
        aria-label={`${playing ? 'Pause' : 'Play'} ${slot.label}`}
        onClick={toggle}
        className="absolute bottom-3 right-3 flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-ink"
      >
        {playing ? <Pause size={16} /> : <Play size={16} />}
      </button>
    </div>
  )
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
        <LoopingClip slot={slot} />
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
        {slot.label}
        {slot.concept ? ' · AI-generated preview' : ''}
      </figcaption>
    </figure>
  )
}
