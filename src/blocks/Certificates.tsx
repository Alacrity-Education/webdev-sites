import React from 'react'
import { joined, Md } from '@/components/Md'
import { Section, type SectionProps } from './Section'

type Item = { issuer: string; subject: string; numbers: string[] }

/** Authorisations: who issued them, for what, number and date. */
export const Certificates: React.FC<SectionProps & { items: Item[]; note?: string }> = ({ items, note, ...section }) => (
  <Section {...section}>
    <ul className="certificates">
      {items.map((c) => (
        <li key={c.issuer + c.numbers[0]}>
          <h3>{c.issuer}</h3>
          <p>{joined(c.subject)}</p>
          <ul className="numbers">
            {c.numbers.map((n) => (
              <li key={n}>{joined(n)}</li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
    {note && (
      <p className="note">
        <Md>{note}</Md>
      </p>
    )}
  </Section>
)
