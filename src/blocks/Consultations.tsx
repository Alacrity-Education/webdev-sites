import React from 'react'
import { A, Buttons, joined } from '@/components/Md'
import { getGlobal } from '@/data/site'
import type { Action, Consultation } from '@/types'
import { Section, type SectionProps } from './Section'

/** The practices: day and hours, doctor, source. `short` is the front page: one line each, linked to its card. */
export const Consultations: React.FC<SectionProps & { short?: boolean; actions?: Action[] }> = async ({ short, actions, ...section }) => {
  const { items = [] } = await getGlobal<{ items: Consultation[] }>('consultations')
  if (short)
    return (
      <Section {...section}>
        <ul className="agenda">
          {items.map((c) => (
            <li key={c.id}>
              <A href={`/consultatii#${c.id}`}>{c.name}</A>
              <span>{c.doctor}</span>
              <When times={c.when} />
            </li>
          ))}
        </ul>
        <Buttons actions={actions} />
      </Section>
    )
  return (
    <Section {...section}>
      <ul className="cards">
        {items.map((c) => (
          <li className="card" id={c.id} key={c.id}>
            <h2>{c.name}</h2>
            <When times={c.when} />
            <p>
              <strong>{c.doctor}</strong>, {c.role}
            </p>
            <p className="card-source">
              <A href={c.source}>Detalii, pe site-ul oficial</A>, din {c.updated}
            </p>
          </li>
        ))}
      </ul>
    </Section>
  )
}

const When: React.FC<{ times: string[] }> = ({ times }) => (
  <p className="when">
    {times.map((t) => (
      <span className="line" key={t}>
        {joined(t)}
      </span>
    ))}
  </p>
)
