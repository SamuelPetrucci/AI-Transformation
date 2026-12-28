import { NextRequest, NextResponse } from 'next/server'
import { sendEmail } from '@/lib/email'

// Mail relay for the C&M Homes website's request form.
// Recipients come from the environment, so a caller cannot choose who gets mail.
const escape = (value: string) =>
  value.replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`)

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => null)
  const field = (key: string, max: number) =>
    String(body?.[key] ?? '').trim().slice(0, max)

  // Honeypot: pretend it worked so bots do not retry.
  if (field('website', 10)) return NextResponse.json({ sent: true })

  const name = field('name', 100)
  const phone = field('phone', 40)
  const email = field('email', 200)
  const type = field('type', 60)
  const city = field('city', 100)
  const budget = field('budget', 40)
  const timeline = field('timeline', 40)
  const details = field('details', 4000)
  if (!name || !phone || !/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(email)) {
    return NextResponse.json({ sent: false }, { status: 400 })
  }

  const to = process.env.CM_LEAD_TO
  if (!to) {
    console.error('CM_LEAD_TO is not set')
    return NextResponse.json({ sent: false }, { status: 500 })
  }

  const tel = phone.replace(/[^0-9+]/g, '')
  const rows: [string, string][] = [
    ['Name', escape(name)],
    ['Phone', `<a href="tel:${tel}">${escape(phone)}</a>`],
    ['Email', `<a href="mailto:${escape(email)}">${escape(email)}</a>`],
    ['City', escape(city)],
    ['Project', escape(type)],
    ['Budget', escape(budget)],
    ['Start', escape(timeline)],
  ]
  const table = rows
    .filter(([, value]) => value)
    .map(
      ([label, value]) =>
        `<tr><td style="padding:10px 16px;border-bottom:1px solid #eee;color:#666;width:90px;vertical-align:top">${label}</td><td style="padding:10px 16px;border-bottom:1px solid #eee;font-weight:600">${value}</td></tr>`,
    )
    .join('')

  const result = await sendEmail({
    to,
    bcc: process.env.TO_EMAIL,
    replyTo: email,
    subject: `New quote request: ${[name, type, budget].filter(Boolean).join(' · ')}`.replace(/[\r\n]+/g, ' '),
    html: `<div style="font-family:Arial,sans-serif;max-width:560px;margin:0 auto;color:#222;border:1px solid #e5e5e5;border-radius:8px;overflow:hidden">
<div style="background:#2b2350;color:#fff;padding:18px 16px"><div style="font-size:13px;opacity:.8">C&amp;M Homes website</div><div style="font-size:20px;font-weight:700">New quote request</div></div>
<table style="width:100%;border-collapse:collapse;font-size:15px">${table}</table>
${details ? `<div style="padding:16px"><div style="color:#666;margin-bottom:6px">About the project</div><div style="white-space:pre-wrap;line-height:1.5">${escape(details)}</div></div>` : ''}
<div style="padding:14px 16px;background:#f6f5fa;font-size:13px;color:#555">Reply to this email to answer ${escape(name)} directly.</div>
</div>`,
  })

  return NextResponse.json({ sent: result.success }, { status: result.success ? 200 : 502 })
}
