import React from 'react'
import { Section, type SectionProps } from './Section'

/** A list of company names, as text. */
export const Names: React.FC<SectionProps & { names: string[] }> = ({ names, ...section }) => (
  <Section {...section}>
    <ul className="names">
      {names.map((n) => (
        <li key={n}>{n}</li>
      ))}
    </ul>
  </Section>
)
