import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import CalendlyButton from './CalendlyButton'

const problems = [
  { problem: 'We miss calls and lose jobs', solution: 'An AI receptionist that answers, books and logs every lead.', href: '/receptionist' },
  { problem: 'We need more customers', solution: 'Content shooting, a content engine and managed Google and social ads.', href: '/content' },
  { problem: 'Our projects look better in person than online', solution: 'Aerial photos, progress shoots, and walkthrough video for homes and job sites.', href: '/content/drone' },
  { problem: 'Our information is scattered', solution: 'Data agents, lead search and dashboards in one place.', href: '/growth' },
  { problem: 'Jobs and crews are hard to run', solution: 'Design, cost planning, scheduling, timesheets and CRM for builders.', href: '/construction' },
  { problem: 'Our website does not bring in work', solution: 'A website connected to your leads, booking, receptionist and ads.', href: '/work' },
  { problem: 'Our software does not fit how we work', solution: 'Custom apps and integrations that you own.', href: '/pricing' },
]

const steps = [
  { title: 'Work alongside you', text: 'We learn how your business runs, with the people who do the work.' },
  { title: 'Match the tools to the job', text: 'We pick from Claude, ChatGPT, Gemini, Grok and other tools for each task, not just one vendor.' },
  { title: 'Build and hand over', text: 'We set up the stack, train your team and stay on to improve it.' },
]

export default function ForwardDeployed() {
  return (
    <section id="forward-deployed" className="relative py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="band-ink rounded-3xl p-6 sm:p-10">
          <p className="font-mono text-xs uppercase tracking-[0.16em] opacity-80">
            Forward deployed engineering
          </p>
          <h2 className="font-display mt-4 max-w-3xl text-3xl font-semibold tracking-tight sm:text-4xl">
            We work inside your business and build what solves the problem.
          </h2>
          <p className="mt-4 max-w-2xl opacity-85">
            Our engineers learn how you operate, find what is costing you time or money, then build, set up and support the fix. These are some of the problems we take on.
          </p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {problems.map((item) => (
              <li key={item.problem}>
                <Link href={item.href} className="block h-full rounded-2xl border border-paper/25 p-5 transition-colors hover:bg-white/10">
                  <h3 className="font-display text-lg font-semibold">“{item.problem}”</h3>
                  <p className="mt-2 text-sm opacity-80">{item.solution}</p>
                </Link>
              </li>
            ))}
          </ul>
          <ol className="mt-8 grid gap-6 md:grid-cols-3">
            {steps.map((step, index) => (
              <li key={step.title} className="border-t border-paper/25 pt-4">
                <p className="font-mono text-[11px] tracking-wider opacity-70">0{index + 1}</p>
                <h3 className="font-display mt-1 text-lg font-semibold">{step.title}</h3>
                <p className="mt-1 text-sm opacity-80">{step.text}</p>
              </li>
            ))}
          </ol>
          <CalendlyButton className="cta-pill mt-8">
            Talk to an engineer
            <ArrowUpRight className="h-4 w-4" />
          </CalendlyButton>
        </div>
      </div>
    </section>
  )
}
