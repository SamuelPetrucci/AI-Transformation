'use client'

import { useEffect, useRef, useState } from 'react'
import { Pause, Play } from 'lucide-react'

/** The AIT Plans build film, behind the hero. Stays on its still frame for reduced motion. */
export default function HeroFilm() {
  const video = useRef<HTMLVideoElement>(null)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    const film = video.current
    if (!film) return
    film.src = window.matchMedia('(max-width: 767px)').matches ? '/video/build-mobile.mp4' : '/video/build.mp4'
    if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) void film.play().catch(() => {})
  }, [])

  return (
    <>
      <video
        ref={video}
        muted
        loop
        playsInline
        preload="none"
        poster="/video/start.jpg"
        aria-hidden="true"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute bottom-4 right-4 z-10 flex items-center gap-2">
        <p className="rounded-full bg-white/90 px-3 py-1.5 text-xs text-ink">Generated concept, not a completed home.</p>
        <button
          type="button"
          aria-label={playing ? 'Pause film' : 'Play film'}
          onClick={() => (playing ? video.current?.pause() : void video.current?.play())}
          className="rounded-full bg-white/90 p-2 text-ink"
        >
          {playing ? <Pause size={14} /> : <Play size={14} />}
        </button>
      </div>
    </>
  )
}
