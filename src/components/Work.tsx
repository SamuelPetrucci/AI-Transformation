import Image from 'next/image'
import AppDemos from './AppDemos'
import { ArrowUpRight } from 'lucide-react'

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
  {
    name: 'C&M Homes',
    href: 'https://www.cmhomesllc.com/',
    text: 'Website for a Hampton Roads, VA remodeling and building company, with a project gallery and free quote requests.',
    image: '/images/work/cm-homes.jpg',
  },
]

export default function Work({ sitesOnly = false }: { sitesOnly?: boolean }) {
  const Heading = sitesOnly ? 'h2' : 'h1'
  return (
    <section id="work" className="relative py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <p className="overline mb-4">Portfolio</p>
        <Heading className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-5xl">
          {sitesOnly ? 'Websites we have built' : 'Recent work'}
        </Heading>

        <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {sites.map((site) => {
            const card = (
              <>
                <Image
                  src={site.image}
                  alt={`${site.name} website`}
                  width={1280}
                  height={800}
                  sizes="(min-width: 1024px) 370px, (min-width: 768px) 560px, 100vw"
                  className="h-auto w-full border-b border-[var(--line)]"
                />
                <div className="p-6">
                  <h3 className="font-display flex items-center gap-2 text-xl font-semibold text-ink">
                    {site.name}
                    {site.href && <ArrowUpRight aria-hidden="true" className="h-5 w-5 text-signal" />}
                  </h3>
                  <p className="mt-2 text-sm text-ink-soft">{site.text}</p>
                </div>
              </>
            )
            const cardClass = 'glass-panel block h-full overflow-hidden rounded-3xl'
            return (
              <li key={site.name}>
                {site.href ? (
                  <a href={site.href} target="_blank" rel="noopener noreferrer" aria-label={`Visit the ${site.name} website (opens in a new tab)`} className={`${cardClass} transition-colors hover:border-signal/40`}>
                    {card}
                  </a>
                ) : (
                  <div className={cardClass}>{card}</div>
                )}
              </li>
            )
          })}
        </ul>

        {!sitesOnly && (
          <>
            <h2 className="font-display mt-16 text-2xl font-semibold text-ink">Apps, and how they work</h2>
            <p className="mt-2 text-sm text-ink-soft">
              Screenshots of working software, filled with sample data. No real customer information is shown.
            </p>
            <AppDemos />
          </>
        )}
      </div>
    </section>
  )
}
