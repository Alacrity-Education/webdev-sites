import React from 'react'
import { joined } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** Client names, as text. */
export const Names: React.FC<SectionProps & { names: string[] }> = ({ names, ...section }) => (
  <Section {...section}>
    <ul className="names">
      {names.map((n) => (
        <li key={n}>{joined(n)}</li>
      ))}
    </ul>
  </Section>
)
