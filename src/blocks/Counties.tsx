import React from 'react'
import { Section, type SectionProps } from './Section'

/** A list of place names in columns. */
export const Counties: React.FC<SectionProps & { names: string[]; note?: string }> = ({ names, note, ...section }) => (
  <Section {...section}>
    <ul className="counties">
      {names.map((n) => (
        <li key={n}>{n}</li>
      ))}
    </ul>
    {note && <p className="note">{note}</p>}
  </Section>
)
