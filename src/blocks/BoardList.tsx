import React from 'react'
import { getBar } from '@/data/site'
import { Section, type SectionProps } from './Section'

/** The council or the insurance house, from bar.json. */
export async function BoardList({ of, ...section }: SectionProps & { of: 'council' | 'insurance' }) {
  const board = (await getBar())[of]
  return (
    <Section title={board.title} {...section}>
      <dl className="board">
        {board.people.map((p) => (
          <div key={p.role}>
            <dt>{p.role}</dt>
            {p.names.map((n) => (
              <dd key={n}>{n}</dd>
            ))}
          </div>
        ))}
      </dl>
    </Section>
  )
}
