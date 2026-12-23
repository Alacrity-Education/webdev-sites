import React from 'react'
import { Building, type BuildingName } from '@/components/Building'
import { A, joined } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** What the company builds, each with a small drawing. */
export const Buildings: React.FC<SectionProps & { items: { drawing: BuildingName; title: string; href?: string }[]; note?: string }> = ({ items, note, ...section }) => (
  <Section {...section}>
    <ul className="buildings">
      {items.map((i) => (
        <li key={i.title}>
          <Building name={i.drawing} />
          <h3>{i.href ? <A href={i.href}>{joined(i.title)}</A> : joined(i.title)}</h3>
        </li>
      ))}
    </ul>
    {note && <p className="note">{joined(note)}</p>}
  </Section>
)
