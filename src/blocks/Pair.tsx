import React from 'react'
import { joined, Paragraphs } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** Two short texts side by side. */
export const Pair: React.FC<SectionProps & { items: { title: string; id?: string; text: string[] }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <div className="pair">
      {items.map((i) => (
        <div className="prose" id={i.id} key={i.title}>
          {section.title ? <h3>{joined(i.title)}</h3> : <h2>{joined(i.title)}</h2>}
          <Paragraphs text={i.text} />
        </div>
      ))}
    </div>
  </Section>
)
