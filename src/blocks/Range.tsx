import React from 'react'
import { A } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** The categories as a plain list of links, in the order of the menu. */
export const Range: React.FC<SectionProps & { items: { title: string; href: string; text: string }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="range">
      {items.map((i) => (
        <li key={i.title}>
          <A href={i.href}>
            <strong>{i.title}</strong>
            <span>{i.text}</span>
          </A>
        </li>
      ))}
    </ul>
  </Section>
)
