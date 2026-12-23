import React from 'react'
import { A, joined } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** What a customer comes for: one row per task, the whole row is the link. */
export const Tasks: React.FC<SectionProps & { items: { label: string; text: string; href: string }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="tasks">
      {items.map((t) => (
        <li key={t.href}>
          <A href={t.href}>
            <strong>{joined(t.label)}</strong>
            <span>{joined(t.text)}</span>
          </A>
        </li>
      ))}
    </ul>
  </Section>
)
