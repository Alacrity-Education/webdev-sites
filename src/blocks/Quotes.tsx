import React from 'react'
import { A } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** Statements the company publishes on its own site, each with its source. */
export const Quotes: React.FC<SectionProps & { items: { text: string; name: string; role: string; href: string }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="quotes">
      {items.map((q) => (
        <li key={q.name}>
          <blockquote>„{q.text}”</blockquote>
          <p>
            <strong>{q.name}</strong>, {q.role}
          </p>
          <p>
            <A className="more" href={q.href}>{`Vezi pe lignaprod.ro`}</A>
          </p>
        </li>
      ))}
    </ul>
  </Section>
)
