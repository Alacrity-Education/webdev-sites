import React from 'react'
import { Buttons, joined } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

const FRACTIONS = [
  { name: '0–5 mm', min: 0, max: 5 },
  { name: '1–5 mm', min: 1, max: 5 },
  { name: '5–10 mm', min: 5, max: 10 },
  { name: '10–20 mm', min: 10, max: 20 },
]
const PX = 7 // drawing units for one millimetre

/** The four fractions of expanded clay, as circles drawn to one scale: the smallest and the largest grain of each. */
export const Grains: React.FC<SectionProps & { actions?: Action[] }> = ({ actions, ...section }) => (
  <Section {...section}>
    <figure>
      <ul className="grains">
        {FRACTIONS.map(({ name, min, max }) => {
          const w = (min + max) * PX + (min ? 14 : 0)
          return (
            <li key={name}>
              <svg aria-hidden="true" height={max * PX} style={{ height: `calc(var(--grain) * ${max / 20})` }} viewBox={`0 0 ${w} ${max * PX}`} width={w}>
                {min > 0 && <circle cx={(min * PX) / 2} cy={max * PX - (min * PX) / 2} fill="currentColor" r={(min * PX) / 2} />}
                <circle cx={w - (max * PX) / 2} cy={(max * PX) / 2} fill="currentColor" r={(max * PX) / 2} />
              </svg>
              <strong>{joined(name)}</strong>
            </li>
          )
        })}
      </ul>
      <figcaption>Cea mai mică și cea mai mare granulă din fiecare fracție, desenate la aceeași scară, mărite.</figcaption>
    </figure>
    <Buttons actions={actions} />
  </Section>
)
