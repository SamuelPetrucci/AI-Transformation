'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { Mic, PhoneCall, PhoneOff } from 'lucide-react'
import type Vapi from '@vapi-ai/web'

// Vapi public keys are meant for the browser. Restrict the key in the Vapi
// dashboard to this site's domain and this assistant.
const PUBLIC_KEY = process.env.NEXT_PUBLIC_VAPI_PUBLIC_KEY
const ASSISTANT_ID = '924c5515-4ce9-47e4-8500-092bc094b665'

type Status = 'idle' | 'connecting' | 'live' | 'error'

export default function RileyDemo({ hero = false }: { hero?: boolean }) {
  const [status, setStatus] = useState<Status>('idle')
  const [speaking, setSpeaking] = useState(false)
  const vapiRef = useRef<Vapi | null>(null)

  useEffect(() => () => void vapiRef.current?.stop(), [])

  // The hero still offers the phone number when the browser key is not set.
  if (!PUBLIC_KEY && !hero) return null

  async function start() {
    setStatus('connecting')
    try {
      if (!vapiRef.current) {
        const { default: VapiClient } = await import('@vapi-ai/web')
        const vapi = new VapiClient(PUBLIC_KEY as string)
        vapi.on('call-start', () => setStatus('live'))
        vapi.on('call-end', () => {
          setStatus('idle')
          setSpeaking(false)
        })
        vapi.on('speech-start', () => setSpeaking(true))
        vapi.on('speech-end', () => setSpeaking(false))
        vapi.on('error', () => setStatus('error'))
        vapiRef.current = vapi
      }
      const call = await vapiRef.current.start(ASSISTANT_ID)
      if (!call) setStatus('error')
    } catch {
      setStatus('error')
    }
  }

  function stop() {
    void vapiRef.current?.stop()
    setStatus('idle')
    setSpeaking(false)
  }

  const active = status === 'connecting' || status === 'live'
  const message = {
    idle: 'Uses your microphone. The call is recorded. Bookings are real.',
    connecting: 'Connecting…',
    live: speaking ? 'Riley is speaking…' : 'Riley is listening…',
    error: 'The demo could not start. Check microphone access and try again.',
  }[status]

  const talkButton = PUBLIC_KEY && (
    <button type="button" onClick={active ? stop : start} className="cta-pill">
      {active ? <PhoneOff aria-hidden="true" className="h-4 w-4" /> : <Mic aria-hidden="true" className="h-4 w-4" />}
      {active ? 'End call' : 'Talk to Riley'}
    </button>
  )

  if (hero) {
    return (
      <div className="rounded-2xl border border-signal/30 bg-white/70 p-4">
        <p className="font-display font-semibold text-ink">Test Riley, our AI receptionist</p>
        <div className="mt-3 flex flex-wrap items-center gap-3">
          {talkButton}
          <a href="tel:+18603398543" className="btn-ghost whitespace-nowrap">
            <PhoneCall aria-hidden="true" className="h-4 w-4" />
            Call (860) 339-8543
          </a>
          <Link href="/receptionist" className="text-sm font-semibold text-signal">How it works</Link>
        </div>
        <p role="status" className="mt-2 text-xs text-ink-soft">
          {!PUBLIC_KEY || status === 'idle' ? 'You are talking to an AI. Calls are recorded and bookings are real.' : message}
        </p>
      </div>
    )
  }

  return (
    <div className="mt-8 rounded-2xl border border-signal/30 bg-signal/5 p-5">
      <h3 className="font-display text-lg font-semibold text-ink">Try it live</h3>
      <p className="mt-1 text-sm text-ink-soft">
        Ask Riley about our services, or book a discovery call.
      </p>
      <div className="mt-4">{talkButton}</div>
      <p role="status" className="mt-3 text-xs text-ink-soft">
        {message}
      </p>
    </div>
  )
}
