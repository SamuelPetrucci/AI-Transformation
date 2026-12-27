import { ArrowDown, BellRing, CalendarCheck, LayoutDashboard, MessageCircle, PhoneIncoming, Bot } from 'lucide-react'

const outcomes = [
  { icon: CalendarCheck, title: 'Books it', text: 'Checks your calendar and books the call or appointment into an open slot.' },
  { icon: MessageCircle, title: 'Answers it', text: 'Handles common questions using the facts you give it.' },
  { icon: BellRing, title: 'Escalates it', text: 'Cannot solve it? It takes the details and sends your team a ticket.' },
]

const box = 'rounded-2xl border border-ink/10 bg-white/70 p-5 dark:bg-white/5'

function Step({ icon: Icon, title, text }: { icon: typeof Bot; title: string; text: string }) {
  return (
    <div className={`${box} mx-auto w-full max-w-md text-center`}>
      <Icon aria-hidden="true" className="mx-auto h-6 w-6 text-signal" />
      <h4 className="mt-2 font-display text-lg font-semibold text-ink">{title}</h4>
      <p className="text-sm text-ink-soft">{text}</p>
    </div>
  )
}

const Arrow = () => <ArrowDown aria-hidden="true" className="mx-auto my-2 h-5 w-5 text-signal" />

export default function AgentFlow() {
  return (
    <div className="mt-16">
      <h3 className="text-center font-display text-2xl font-semibold text-ink">How an AI answering agent works while you sleep</h3>
      <div className="mt-8">
        <Step icon={PhoneIncoming} title="A customer calls" text="Day or night, by phone or from your website." />
        <Arrow />
        <Step icon={Bot} title="The AI agent answers" text="It listens, understands what they need and replies out loud." />
        <Arrow />
        <ul className="grid gap-3 md:grid-cols-3">
          {outcomes.map(({ icon: Icon, title, text }) => (
            <li key={title} className={`${box} text-center`}>
              <Icon aria-hidden="true" className="mx-auto h-6 w-6 text-signal" />
              <h4 className="mt-2 font-display text-lg font-semibold text-ink">{title}</h4>
              <p className="text-sm text-ink-soft">{text}</p>
            </li>
          ))}
        </ul>
        <Arrow />
        <Step icon={LayoutDashboard} title="You wake up to the results" text="Bookings on your calendar, calls and follow-ups ready to review." />
      </div>
    </div>
  )
}
