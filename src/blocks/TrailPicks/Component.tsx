import React from 'react'
import type { Action } from '@/types'
import { getTrails } from '@/data/site'
import { TrailCard } from '@/components/Card'
import { Buttons } from '@/components/Md'
import { Section, type SectionProps } from '../Section/Component'

/** A few trails by number, each with its paint mark. */
export const TrailPicksBlock: React.FC<SectionProps & { trails: number[]; actions: Action[] }> = async ({ trails, actions, ...section }) => {
  const all = await getTrails()
  return (
    <Section {...section}>
      <ul className="cards">
        {trails.map((n) => {
          const t = all.find((x) => x.number === n)
          if (!t) throw new Error(`trailPicks: there is no trail ${n}`)
          return <TrailCard key={n} trail={t} />
        })}
      </ul>
      <Buttons actions={actions} />
    </Section>
  )
}
