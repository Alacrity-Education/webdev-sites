import React from 'react'
import { joined } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** Stages in their order. */
export const Steps: React.FC<SectionProps & { items: string[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ol className="steps">
      {items.map((s) => (
        <li key={s}>{joined(s)}</li>
      ))}
    </ol>
  </Section>
)
