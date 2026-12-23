import React from 'react'
import { joined, Md } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** The authorities that authorised the company, and for what. */
export const Domains: React.FC<SectionProps & { items: { name: string; scope: string[] }[]; note?: string }> = ({ items, note, ...section }) => (
  <Section {...section}>
    <ul className="domains">
      {items.map((d) => (
        <li key={d.name}>
          <h3>{joined(d.name)}</h3>
          {d.scope.map((s) => (
            <p key={s}>{joined(s)}</p>
          ))}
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
