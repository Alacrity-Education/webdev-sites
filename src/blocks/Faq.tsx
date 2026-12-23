import React from 'react'
import { joined, Paragraphs } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** Questions that open on click, answered in the company's own words. */
export const Faq: React.FC<SectionProps & { items: { q: string; text?: string[]; list?: string[]; after?: string[] }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <div className="faq">
      {items.map((f, i) => (
        <details key={i}>
          <summary>{joined(f.q)}</summary>
          <div className="prose">
            <Paragraphs list={f.list} text={f.text} />
            <Paragraphs text={f.after} />
          </div>
        </details>
      ))}
    </div>
  </Section>
)
