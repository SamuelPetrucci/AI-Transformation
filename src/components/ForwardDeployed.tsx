import { ArrowUpRight } from 'lucide-react'
import CalendlyButton from './CalendlyButton'

const models = ['Claude', 'ChatGPT', 'Gemini', 'Grok']

const steps = [
  { title: 'Work alongside you', text: 'We learn how your business runs, with the people who do the work.' },
  { title: 'Match the tools to the job', text: 'We compare AI models and software for each task instead of forcing one vendor.' },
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
            The right tech stack for your business, built with you.
          </h2>
          <p className="mt-4 max-w-2xl opacity-85">
            We work across the major AI models and pick what fits your operation, your budget and your data.
          </p>
          <ul aria-label="AI models we work with" className="mt-6 flex flex-wrap gap-2">
            {models.map((model) => (
              <li key={model} className="rounded-full border border-paper/30 px-4 py-1.5 text-sm font-semibold">
                {model}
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
