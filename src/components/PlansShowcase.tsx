'use client'

import { useState } from 'react'
import Image from 'next/image'
import { ArrowUpRight } from 'lucide-react'

const APP = 'https://true-north-plans.vercel.app'
const dir = '/images/construction'

const outputs = [
  { id: 'model', tab: '3D model', width: 1600, height: 1044, text: 'Change wall heights, roof pitch, truss type, doors and windows, and the model, ridge heights and truss counts update.' },
  { id: 'framing', tab: 'Framing', width: 1600, height: 1044, text: 'Peel off the roofing and siding to see the 2×6 walls, trusses and headers before anyone cuts lumber.' },
  { id: 'floor', tab: 'Floor plan', width: 1426, height: 928, text: 'A dimensioned floor plan with the door and window schedule on the same sheet.' },
  { id: 'elevation', tab: 'Elevations', width: 1426, height: 928, text: 'Front, rear and side elevations with heights, roofing and siding called out.' },
  { id: 'roof', tab: 'Roof framing', width: 1426, height: 928, text: 'Roof framing plan with a framing schedule listing each member, size and quantity.' },
  { id: 'schedule', tab: 'Schedules', width: 1426, height: 928, text: 'Door and window types with unit sizes, rough openings, headers and materials.' },
]

const rooms = [
  ['home-kitchen', 'Kitchen and living room'],
  ['home-bath', 'Bathroom'],
  ['home-bedroom', 'Bedroom'],
]

export default function PlansShowcase() {
  const [active, setActive] = useState(outputs[0])

  return (
    <div className="mt-10">
      <div className="glass-panel rounded-3xl p-4 sm:p-8">
        <h3 className="font-display text-2xl font-semibold text-ink">A 36′ × 26′ garage and workshop, start to drawings</h3>
        <p className="mt-2 text-ink-soft">One model drives the 3D view and every sheet. These are screens from the design tool we built for it.</p>
        <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Choose an output">
          {outputs.map((item) => (
            <button
              key={item.id}
              type="button"
              aria-pressed={item.id === active.id}
              onClick={() => setActive(item)}
              className={`rounded-full border px-4 py-2 text-sm font-semibold ${item.id === active.id ? 'border-ink bg-ink text-white' : 'border-[var(--line)] bg-white/60 text-ink'}`}
            >
              {item.tab}
            </button>
          ))}
        </div>
        <a href={`${dir}/garage-${active.id}.webp`} target="_blank" rel="noopener noreferrer" className="mt-4 block">
          <Image src={`${dir}/garage-${active.id}.webp`} alt={`Garage and workshop project: ${active.tab}`} width={active.width} height={active.height} sizes="(min-width: 1152px) 1088px, 100vw" className="h-auto w-full rounded-xl border border-[var(--line)]" />
        </a>
        <p className="mt-3 text-sm text-ink-soft">{active.text} Select the image to see it full size.</p>
      </div>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        {rooms.map(([file, label]) => (
          <figure key={file}>
            <Image src={`${dir}/${file}.webp`} alt={`Photoreal render of a sample home: ${label}`} width={960} height={540} sizes="(min-width: 640px) 33vw, 100vw" className="h-auto w-full rounded-2xl" />
            <figcaption className="mt-2 text-sm text-ink-soft">{label}, rendered in AIT Plans</figcaption>
          </figure>
        ))}
      </div>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <a href={`${APP}/demo`} target="_blank" rel="noopener noreferrer" className="btn-primary">
          Try the 3D demo <ArrowUpRight className="h-4 w-4" />
        </a>
        <a href={APP} target="_blank" rel="noopener noreferrer" className="btn-ghost">
          Visit AIT Plans
        </a>
      </div>
    </div>
  )
}
