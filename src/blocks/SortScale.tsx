import React from 'react'
import { Grain, names, range } from '@/components/Grain'
import { Buttons } from '@/components/Md'
import { getCompany } from '@/data/site'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

/** All products side by side, their largest grains drawn to one scale. */
export async function SortScale({ actions, ...section }: SectionProps & { actions?: Action[] }) {
  const { sorts } = await getCompany()
  const n = names[section.locale]
  return (
    <Section {...section}>
      <div className="scale">
        {[sorts.filter((s) => !s.raw), sorts.filter((s) => s.raw)].map((group, i) => (
          <div key={i}>
            <h3>{i ? n.raw : n.sorts}</h3>
            <ul>
              {group.map((s) => (
                <li key={range(s)}>
                  <Grain sort={s} />
                  <span>{range(s)}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <Buttons actions={actions} />
    </Section>
  )
}
