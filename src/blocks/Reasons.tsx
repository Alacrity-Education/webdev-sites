import React from 'react'
import { joined, Md } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** Short titled texts in a grid, or a timeline when the titles are years. */
export const Reasons: React.FC<SectionProps & { items: { title: string; text: string }[]; years?: boolean }> = ({ items, years, ...section }) => (
  <Section {...section}>
    <ul className={years ? 'reasons years' : 'reasons'}>
      {items.map((r) => (
        <li key={r.title}>
          <h3>{joined(r.title)}</h3>
          <p>
            <Md>{r.text}</Md>
          </p>
        </li>
      ))}
    </ul>
  </Section>
)
