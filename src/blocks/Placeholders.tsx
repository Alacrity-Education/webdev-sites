import React from 'react'
import { joined } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** What the company still has to supply, marked as missing. */
export const Placeholders: React.FC<SectionProps & { items: { title: string; text: string }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <div className="placeholders">
      {items.map((i) => (
        <div className="placeholder" key={i.title}>
          <strong>De completat: {i.title}</strong>
          <p>{joined(i.text)}</p>
        </div>
      ))}
    </div>
  </Section>
)
