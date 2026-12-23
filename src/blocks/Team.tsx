import React from 'react'
import { Md } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** Names and jobs, as the company lists them. */
export const Team: React.FC<SectionProps & { items: { name: string; role: string }[]; note?: string }> = ({ items, note, ...section }) => (
  <Section {...section}>
    <ul className="team">
      {items.map((i) => (
        <li key={i.name}>
          <strong>{i.name}</strong>
          <span>{i.role}</span>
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
