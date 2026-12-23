import React from 'react'
import { Drawing } from '@/components/drawings'
import { A, joined } from '@/components/Md'
import { Section, type SectionProps } from './Section'

type Item = { title: string; text: string; href: string; drawing: string }

/** The three services, each with its drawing; the whole card is the link. */
export const Services: React.FC<SectionProps & { items: Item[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="services">
      {items.map((i) => (
        <li key={i.href}>
          <Drawing name={i.drawing} />
          <h3>
            <A href={i.href}>{joined(i.title)}</A>
          </h3>
          <p>{joined(i.text)}</p>
        </li>
      ))}
    </ul>
  </Section>
)
