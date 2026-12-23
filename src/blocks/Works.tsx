import React from 'react'
import { Buttons, joined } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

type Item = { year: string; place: string; work: string; client: string; fibre?: string }

/** Past works, newest first. */
export const Works: React.FC<SectionProps & { items: Item[]; actions?: Action[] }> = ({ items, actions, ...section }) => {
  const H = section.title ? 'h3' : 'h2'
  return (
    <Section {...section}>
      <ol className="works">
        {items.map((i) => (
          <li key={i.place + i.year}>
            <span className="work-year">{i.year}</span>
            <div>
              <H>{joined(i.place)}</H>
              <p>{joined(i.work)}</p>
              {i.fibre && <p>{joined(i.fibre)}</p>}
              <p className="work-client">Client: {joined(i.client)}</p>
            </div>
          </li>
        ))}
      </ol>
      <Buttons actions={actions} />
    </Section>
  )
}
