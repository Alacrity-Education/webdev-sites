import React from 'react'
import { Buttons, joined } from '@/components/Md'
import { getBar } from '@/data/site'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

type Props = SectionProps & { of: 'council' | 'insurance' | 'coordinators'; note?: string; actions?: Action[] }

/** People and what they do, from bar.json. */
export async function BoardList({ of, note, actions, ...section }: Props) {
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
            {p.phone && (
              <dd className="board-phone">
                Telefon <a href={telHref(p.phone)}>{joined(p.phone)}</a>
              </dd>
            )}
          </div>
        ))}
      </dl>
      {note && <p className="note">{joined(note)}</p>}
      <Buttons actions={actions} />
    </Section>
  )
}

const telHref = (phone: string) => `tel:+4${phone.replace(/\s/g, '')}`
