'use client'

import { useEffect, useRef, useState } from 'react'
import { Mic, PhoneOff } from 'lucide-react'
import type Vapi from '@vapi-ai/web'

// Vapi public keys are meant for the browser. Restrict the key in the Vapi
// dashboard to this site's domain and this assistant.
const PUBLIC_KEY = process.env.NEXT_PUBLIC_VAPI_PUBLIC_KEY
const ASSISTANT_ID = '924c5515-4ce9-47e4-8500-092bc094b665'

type Status = 'idle' | 'connecting' | 'live' | 'error'

export default function RileyDemo() {
  const [status, setStatus] = useState<Status>('idle')
  const [speaking, setSpeaking] = useState(false)
  const vapiRef = useRef<Vapi | null>(null)

  useEffect(() => () => void vapiRef.current?.stop(), [])

  if (!PUBLIC_KEY) return null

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

  return (
    <div className="mt-8 rounded-2xl border border-signal/30 bg-signal/5 p-5">
      <h3 className="font-display text-lg font-semibold text-ink">Try it live</h3>
      <p className="mt-1 text-sm text-ink-soft">
        Ask Riley about our services, or book a discovery call.
      </p>
      <button type="button" onClick={active ? stop : start} className="cta-pill mt-4">
        {active ? <PhoneOff aria-hidden="true" className="h-4 w-4" /> : <Mic aria-hidden="true" className="h-4 w-4" />}
        {active ? 'End call' : 'Talk to Riley'}
      </button>
      <p role="status" className="mt-3 text-xs text-ink-soft">
        {message}
      </p>
    </div>
  )
}
