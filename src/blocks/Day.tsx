import React from 'react'
import { joined } from '@/components/Md'
import { getHours } from '@/data/site'
import type { Slot } from '@/types'
import { Section, type SectionProps } from './Section'

/** The clinic's day, from the first hour to the last. */
const START = 8
const END = 18
const hour = (t: string) => {
  const [h, m] = t.split(':').map(Number)
  return h! + m! / 60
}
const at = (t: string) => `${((hour(t) - START) / (END - START)) * 100}%`

/** Each service as a bar on the same day, so that visitors see what they can do in one visit. `only`: ids from hours.json. */
export const Day: React.FC<SectionProps & { only: string[] }> = async ({ only, ...section }) => {
  const { slots } = await getHours()
  const rows = only.map((id) => {
    const s = slots.find((x) => x.id === id)
    if (!s) throw new Error(`content: no hours "${id}" in globals/hours.json`)
    return s as Slot
  })
  return (
    <Section {...section}>
      <div className="day">
        <ol aria-hidden="true" className="day-scale">
          {[8, 10, 12, 14, 16, 18].map((h) => (
            <li key={h} style={{ left: at(`${h}:00`) }}>
              {h}
            </li>
          ))}
        </ol>
        <ul>
          {rows.map((s) => (
            <li key={s.id}>
              <div>
                <strong>{s.label}</strong>
                {s.note && <span className="line">{s.note}</span>}
              </div>
              <div className="day-time">
                {joined(s.days)}{' '}
                <strong>
                  {s.from}
                  {'⁠–⁠'}
                  {s.to}
                </strong>
              </div>
              <div aria-hidden="true" className="day-track">
                <span style={{ left: at(s.from), right: `calc(100% - ${at(s.to)})` }} />
              </div>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  )
}
