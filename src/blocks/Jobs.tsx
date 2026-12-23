import React from 'react'
import { A, joined } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** What a customer can ask for, each entry leading to its details. */
export const Jobs: React.FC<SectionProps & { items: { title: string; text: string; href: string }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="jobs">
      {items.map((j) => (
        <li key={j.title}>
          <h3>
            <A href={j.href}>{joined(j.title)}</A>
          </h3>
          <p>{joined(j.text)}</p>
        </li>
      ))}
    </ul>
  </Section>
)
