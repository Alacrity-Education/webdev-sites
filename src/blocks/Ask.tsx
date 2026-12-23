import React from 'react'
import { Bullets } from '@/components/Bullets'
import { A, joined } from '@/components/Md'
import { Section, type SectionProps } from './Section'

type Item = { title: string; ask: string[]; label: string; subject: string }

/** The three requests visitors come with: what to have ready, and an e-mail with those points already in it. */
export const Ask: React.FC<SectionProps & { items: Item[]; email: string }> = ({ items, email, ...section }) => (
  <Section {...section}>
    <ul className="ask">
      {items.map((i) => {
        const body = `Bună ziua,\r\n\r\n${i.ask.map((q) => `${q}: `).join('\r\n')}\r\nTelefon: `
        return (
          <li key={i.title}>
            <h3>{joined(i.title)}</h3>
            <Bullets items={i.ask} />
            <A className="btn btn-line" href={`mailto:${email}?subject=${encodeURIComponent(i.subject)}&body=${encodeURIComponent(body)}`}>
              {i.label}
            </A>
          </li>
        )
      })}
    </ul>
  </Section>
)
