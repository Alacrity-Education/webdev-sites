import React from 'react'
import { Section, type SectionProps } from './Section'

/** The clients the company names on its own site. */
export const Clients: React.FC<SectionProps & { names: string[] }> = ({ names, ...section }) => (
  <Section {...section}>
    <ul className="clients">
      {names.map((n) => (
        <li key={n}>{n}</li>
      ))}
    </ul>
  </Section>
)
