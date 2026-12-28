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
  const details = field('details', 4000)
  if (!name || !phone || !/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(email)) {
    return NextResponse.json({ sent: false }, { status: 400 })
  }

  const to = process.env.CM_LEAD_TO
  if (!to) {
    console.error('CM_LEAD_TO is not set')
    return NextResponse.json({ sent: false }, { status: 500 })
  }

  const result = await sendEmail({
    to,
    bcc: process.env.TO_EMAIL,
    replyTo: email,
    subject: `New C&M Homes request: ${type || 'consultation'} (${name})`.replace(/[\r\n]+/g, ' '),
    html: `<h2>New request from the C&amp;M Homes website</h2>
<p><strong>Name:</strong> ${escape(name)}<br>
<strong>Phone:</strong> ${escape(phone)}<br>
<strong>Email:</strong> ${escape(email)}<br>
<strong>Project:</strong> ${escape(type)}</p>
<p style="white-space:pre-wrap">${escape(details)}</p>
<p>Reply to this email to answer ${escape(name)} directly.</p>`,
  })

  return NextResponse.json({ sent: result.success }, { status: result.success ? 200 : 502 })
}
