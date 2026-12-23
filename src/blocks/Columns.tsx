import React from 'react'
import { joined, Paragraphs } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** Two or three short texts side by side, each with its own heading. */
export const Columns: React.FC<SectionProps & { items: { title: string; text: string[] }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <div className="columns">
      {items.map((i) => (
        <div key={i.title}>
          {section.title ? <h3>{joined(i.title)}</h3> : <h2>{joined(i.title)}</h2>}
          <Paragraphs text={i.text} />
        </div>
      ))}
    </div>
  </Section>
)
