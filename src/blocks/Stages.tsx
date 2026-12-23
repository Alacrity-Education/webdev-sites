import React from 'react'
import { joined } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** The stages of a job in their order, each one step higher than the one before. */
export const Stages: React.FC<SectionProps & { items: string[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ol className="stages">
      {items.map((s, i) => (
        <li key={s} style={{ '--i': i } as React.CSSProperties}>
          <span>{joined(s)}</span>
        </li>
      ))}
    </ol>
  </Section>
)
