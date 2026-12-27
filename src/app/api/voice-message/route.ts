import { NextRequest, NextResponse } from 'next/server'
import { sendEmail } from '@/lib/email'

// Called by the voice agent when a caller could not be booked, so the team can
// follow up. It only ever emails the team, never an address from the request.

const WINDOW_MS = 10 * 60 * 1000
const MAX_PER_WINDOW = 5
let recent: number[] = [] // per server instance: a brake, not a hard limit

function clean(value: unknown, max = 200): string {
  return typeof value === 'string' ? value.trim().slice(0, max) : ''
}

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`)
}

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null)
  const fields = {
    Name: clean(body?.name),
    Business: clean(body?.business),
    'Callback number': clean(body?.phone, 40),
    Email: clean(body?.email),
    'Preferred times': clean(body?.preferredTimes, 300),
    Reason: clean(body?.reason, 1000),
  }

  if (!fields.Name || !(fields['Callback number'] || fields.Email)) {
    return NextResponse.json({ sent: false, error: 'A name and a phone number or email are required' }, { status: 400 })
  }

  const now = Date.now()
  recent = recent.filter((t) => now - t < WINDOW_MS)
  if (recent.length >= MAX_PER_WINDOW) {
    return NextResponse.json({ sent: false, error: 'Too many messages' }, { status: 429 })
  }
  recent.push(now)

  const rows = Object.entries(fields)
    .map(([label, value]) => `<p><strong>${label}:</strong> ${escapeHtml(value) || 'Not given'}</p>`)
    .join('')
  const result = await sendEmail({
    to: process.env.TO_EMAIL || 'info@aitransformationllc.com',
    subject: '[CALL BACK] Voice agent message - AI Transformation',
    html: `<h2>A caller needs a follow-up</h2>${rows}`,
  })

  return NextResponse.json({ sent: result.success }, { status: result.success ? 200 : 502 })
}
