import React from 'react'
import { joined, Paragraphs } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** A few numbers the company publishes, with their source under them. */
export const Figures: React.FC<SectionProps & { items: { value: string; label: string }[]; after?: string[] }> = ({ items, after, ...section }) => (
  <Section {...section}>
    <dl className="figures">
      {items.map((i) => (
        <div key={i.label}>
          <dt>{joined(i.label)}</dt>
          <dd>{i.value}</dd>
        </div>
      ))}
    </dl>
    {after && (
      <div className="prose">
        <Paragraphs text={after} />
      </div>
    )}
  </Section>
)
