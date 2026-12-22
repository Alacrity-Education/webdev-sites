import React from 'react'
import { A, joined } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** What the company does for a project, in the order in which it happens. */
export const Stages: React.FC<SectionProps & { items: { title: string; text: string; href: string }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ol className="stages">
      {items.map((i) => (
        <li key={i.href}>
          <h3>
            <A href={i.href}>{joined(i.title)}</A>
          </h3>
          <p>{joined(i.text)}</p>
        </li>
      ))}
    </ol>
  </Section>
)
