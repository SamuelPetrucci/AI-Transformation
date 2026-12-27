import Image from 'next/image'
import { ArrowUpRight, ClipboardList, PhoneCall, PhoneForwarded } from 'lucide-react'
import CalendlyButton from './CalendlyButton'
import RileyDemo from './RileyDemo'
import AgentFlow from './AgentFlow'

const features = [
  { icon: PhoneCall, title: 'Answers in your words', text: 'Your greeting, hours and the questions you want every caller asked.' },
  { icon: PhoneForwarded, title: 'Escalates what it cannot solve', text: 'The details go to your team for follow-up.' },
  { icon: ClipboardList, title: 'Logs every lead', text: 'Caller details, outcome and transcript land in your dashboard.' },
]

export default function VoiceReceptionist() {
  return (
    <section id="voice" className="relative py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div>
          <p className="overline mb-4">AI agents · live demo</p>
          <h1 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">
            Stop losing jobs to missed calls.
          </h1>
          <p className="mt-4 text-ink-soft">
            We set up a voice agent for your business and a dashboard that shows every call. Meet Riley, ours.
          </p>
          <ul className="mt-6 grid gap-4">
            {features.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex gap-4">
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-signal/15 text-signal">
                  <Icon aria-hidden="true" className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-display text-lg font-semibold text-ink">{title}</h3>
                  <p className="text-sm text-ink-soft">{text}</p>
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-8 rounded-2xl border border-signal/30 bg-signal/5 p-5">
            <h3 className="font-display text-lg font-semibold text-ink">Call our agent now</h3>
            <p className="mt-1 text-sm text-ink-soft">Ask Riley about our services, or book a discovery call.</p>
            <a href="tel:+18603398543" className="cta-pill mt-4">
              <PhoneCall aria-hidden="true" className="h-4 w-4" />
              (860) 339-8543
            </a>
            <p className="mt-3 text-xs text-ink-soft">You are talking to an AI. Calls are recorded and bookings are real.</p>
          </div>
          <RileyDemo />
          <CalendlyButton className="cta-pill mt-8">
            Set up my receptionist
            <ArrowUpRight className="h-4 w-4" />
          </CalendlyButton>
        </div>
        <figure>
          <a
            href="/images/work/receptionist.jpg"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="View the receptionist dashboard full size (opens in a new tab)"
            className="theme-preview-frame block"
          >
            <Image
              src="/images/work/receptionist.jpg"
              alt="Voice receptionist dashboard with call totals and recent calls, shown with sample data"
              width={1280}
              height={800}
              sizes="(min-width: 1024px) 560px, 100vw"
              className="h-auto w-full"
            />
          </a>
          <figcaption className="mt-2 text-sm text-ink-soft">Receptionist dashboard, shown with sample data.</figcaption>
        </figure>
      </div>
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <AgentFlow />
      </div>
    </section>
  )
}
