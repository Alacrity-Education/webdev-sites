import React from 'react'
import { joined, Paragraphs } from '@/components/Md'
import { Section, type SectionProps } from './Section'

export const Questions: React.FC<SectionProps & { items: { q: string; a: string[] }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <div className="questions">
      {items.map((i) => (
        <div key={i.q}>
          <h2>{joined(i.q)}</h2>
          <div>
            <Paragraphs text={i.a} />
          </div>
        </div>
      ))}
    </div>
  </Section>
)
