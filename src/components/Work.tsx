import Image from 'next/image'
import { ArrowUpRight, ShieldCheck, UserPlus, type LucideIcon } from 'lucide-react'

const sites = [
  {
    name: 'True North Design & Build',
    text: 'Website for a coastal design and build contractor, with portfolio and quote requests.',
    href: 'https://www.truenorthdb.com/',
    image: '/images/work/true-north.jpg',
  },
  {
    name: 'Tormberg Landscapes',
    text: 'Website for a Groton, CT landscaping company, with quote requests and click-to-call.',
    href: 'https://www.tormberglandscapes.com/',
    image: '/images/work/tormberg.jpg',
  },
]

const systems: { name: string; client: string; text: string; icon: LucideIcon }[] = [
  {
    name: 'Lead capture system',
    client: 'True North Design & Build',
    text: 'Website contact and quote forms feed a password-protected leads CRM, so requests are tracked from first contact.',
    icon: UserPlus,
  },
  {
    name: 'Insurance broker tracking system',
    client: 'Health insurance brokerage',
    text: 'Brokers submit and follow applications, admins manage them in one place, and a daily email summarizes new submissions.',
    icon: ShieldCheck,
  },
]

export default function Work() {
  return (
    <section id="work" className="relative py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <p className="overline mb-4">Portfolio</p>
        <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-5xl">
          Recent work
        </h2>

        <ul className="mt-10 grid gap-6 md:grid-cols-2">
          {sites.map((site) => (
            <li key={site.name}>
              <a
                href={site.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Visit the ${site.name} website (opens in a new tab)`}
                className="glass-panel group block h-full overflow-hidden rounded-3xl transition-colors hover:border-signal/40"
              >
                <Image
                  src={site.image}
                  alt={`Homepage of the ${site.name} website`}
                  width={1280}
                  height={800}
                  sizes="(min-width: 768px) 560px, 100vw"
                  className="h-auto w-full border-b border-[var(--line)]"
                />
                <div className="p-6">
                  <h3 className="font-display flex items-center gap-2 text-xl font-semibold text-ink">
                    {site.name}
                    <ArrowUpRight aria-hidden="true" className="h-5 w-5 text-signal" />
                  </h3>
                  <p className="mt-2 text-sm text-ink-soft">{site.text}</p>
                </div>
              </a>
            </li>
          ))}
        </ul>

        <ul className="mt-6 grid gap-6 md:grid-cols-2">
          {systems.map(({ name, client, text, icon: Icon }) => (
            <li key={name} className="glass-panel rounded-3xl p-6">
              <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-2xl bg-signal/15 text-signal">
                <Icon aria-hidden="true" className="h-5 w-5" />
              </div>
              <h3 className="font-display text-xl font-semibold text-ink">{name}</h3>
              <p className="mt-1 font-mono text-[11px] uppercase tracking-wider text-signal">{client}</p>
              <p className="mt-3 text-sm text-ink-soft">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
