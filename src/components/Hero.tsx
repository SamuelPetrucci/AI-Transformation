'use client'

import { motion, useReducedMotion } from 'framer-motion'
import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'
import ScrollSlide from './ScrollSlide'
import { TypeLine } from './TypeLine'
import { POSITIONING } from '@/config/positioning'
import { getSmsConsultHref } from '@/config/contact'
import RileyDemo from './RileyDemo'
import CalendlyButton from './CalendlyButton'

export default function Hero() {
  const reduceMotion = useReducedMotion()
  const rise = (delay: number) =>
    reduceMotion
      ? {}
      : {
          initial: { opacity: 0, y: 18 },
          animate: { opacity: 1, y: 0 },
          transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] as const },
        }

  return (
    <ScrollSlide id="home" glow="none" className="pt-20">
      <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-10 sm:px-6 lg:grid-cols-[1.05fr_1fr] lg:px-8">
        <div aria-hidden className="mesh absolute inset-0 -z-10" />
        <div
          aria-hidden
          className="grid-fade pointer-events-none absolute inset-0 -z-10 opacity-70"
        />

        <div className="relative flex flex-col items-start">
        <motion.p
          {...rise(0.08)}
          className="relative z-10 mb-5 max-w-2xl text-sm font-medium leading-snug tracking-wide text-signal sm:text-base"
        >
          {POSITIONING.tagline}
        </motion.p>

        <motion.h1
          {...rise(0.12)}
          className="font-display relative z-10 max-w-4xl text-[clamp(2.3rem,4.6vw,3.6rem)] font-extrabold leading-[0.95] tracking-[-0.04em] text-ink"
        >
          {POSITIONING.headline}
        </motion.h1>

        <motion.p
          {...rise(0.22)}
          className="relative z-10 mt-6 max-w-xl text-lg leading-relaxed text-ink-soft sm:text-xl"
        >
          {POSITIONING.support}
        </motion.p>

        <motion.p
          {...rise(0.28)}
          className="relative z-10 mt-4 font-display text-xl font-semibold sm:text-2xl"
        >
          We build <TypeLine />
        </motion.p>

        <motion.div
          {...rise(0.38)}
          className="relative z-10 mt-10 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center [&>*]:whitespace-nowrap"
        >
          <CalendlyButton className="btn-primary">
            Book Free Consultation
            <ArrowUpRight className="h-4 w-4" />
          </CalendlyButton>
          <a href="#offers" className="btn-ghost">
            See what we build
          </a>
          <a href={getSmsConsultHref()} className="btn-ghost">
            Send a text
          </a>
        </motion.div>
        <motion.div {...rise(0.44)} className="relative z-10 mt-5 max-w-xl">
          <RileyDemo hero />
        </motion.div>
        </div>
        <motion.figure {...rise(0.3)} className="relative z-10">
          <div className="theme-preview-frame">
            <Image src="/images/construction/home-exterior.webp" alt="Photoreal render of a sample shingle-style home designed in AIT Plans" width={1600} height={900} priority className="h-auto w-full" />
          </div>
          <figcaption className="mt-3 text-sm text-ink-soft">
            A sample home rendered in AIT Plans, our design and budgeting app for builders.{' '}
            <a href="/construction" className="font-semibold text-signal">See the construction suite</a>
          </figcaption>
        </motion.figure>
      </div>
    </ScrollSlide>
  )
}
