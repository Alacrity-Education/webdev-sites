import React from 'react'
import { joined, Md } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** Three short texts side by side. */
export const Columns: React.FC<SectionProps & { items: { title: string; text: string }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <div className="columns">
      {items.map((i) => (
        <div key={i.title}>
          <h3>{joined(i.title)}</h3>
          <p>
            <Md>{i.text}</Md>
          </p>
        </div>
      ))}
    </div>
  </Section>
)
