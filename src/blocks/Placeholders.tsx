import React from 'react'
import { joined } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** What the company still has to supply. Marked so nobody takes it for content. */
export const Placeholders: React.FC<SectionProps & { items: { title: string; text: string }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <div className="placeholders">
      {items.map((i) => (
        <aside className="placeholder" key={i.title}>
          <strong>De completat: {i.title}</strong>
          <p>{joined(i.text)}</p>
        </aside>
      ))}
    </div>
  </Section>
)
