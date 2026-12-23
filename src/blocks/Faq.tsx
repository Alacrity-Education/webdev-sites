import React from 'react'
import { joined, Paragraphs } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** Questions and answers, all visible: there are few and they are short. */
export const Faq: React.FC<SectionProps & { items: { q: string; a: string[] }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <div className="faq">
      {items.map((i) => (
        <div key={i.q}>
          <h3>{joined(i.q)}</h3>
          <Paragraphs text={i.a} />
        </div>
      ))}
    </div>
  </Section>
)
