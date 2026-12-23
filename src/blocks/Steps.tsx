import React from 'react'
import { joined, Md } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** The three services in the order of a job, with what the company offers free of charge. */
export const Steps: React.FC<SectionProps & { items: { title: string; text: string; mark?: string }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ol className="phases">
      {items.map((s) => (
        <li key={s.title}>
          <h3>{joined(s.title)}</h3>
          <p>
            <Md>{s.text}</Md>
          </p>
          {s.mark && <p className="phase-mark">{joined(s.mark)}</p>}
        </li>
      ))}
    </ol>
  </Section>
)
