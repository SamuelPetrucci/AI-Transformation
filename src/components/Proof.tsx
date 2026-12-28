import Image from 'next/image'
import Link from 'next/link'
import { ArrowRight } from 'lucide-react'

const projects = [
  { name: 'True North Design & Build', text: 'Website with portfolio and quote requests.', image: '/images/work/true-north.jpg' },
  { name: 'C&M Homes', text: 'Remodeling website with a project gallery and quote requests.', image: '/images/work/cm-homes.jpg' },
  { name: 'Broker tracking', text: 'Application tracking for a health insurance brokerage, shown with sample data.', image: '/images/work/ats-applications.jpg' },
  { name: 'AIT Ops Hub', text: 'Our own CRM and operations dashboard, shown with sample data.', image: '/images/work/ops-overview.jpg' },
]

export default function Proof() {
  return (
    <section id="proof" className="relative py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <p className="overline mb-4">Recent work</p>
        <h2 className="font-display text-3xl font-semibold tracking-tight text-ink sm:text-4xl">Built and running.</h2>
        <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {projects.map((project) => (
            <li key={project.name}>
              <Image src={project.image} alt={project.name} width={1280} height={800} sizes="(min-width: 1024px) 270px, (min-width: 640px) 50vw, 100vw" className="aspect-[8/5] w-full rounded-2xl border border-[var(--line)] object-cover object-top" />
              <h3 className="font-display mt-3 text-lg font-semibold text-ink">{project.name}</h3>
              <p className="mt-1 text-sm text-ink-soft">{project.text}</p>
            </li>
          ))}
        </ul>
        <Link href="/work" className="btn-ghost mt-8">
          See all our work <ArrowRight aria-hidden="true" className="h-4 w-4" />
        </Link>
      </div>
    </section>
  )
}
