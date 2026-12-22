import React from 'react'
import { A, joined } from '@/components/Md'
import { Drawing } from '@/components/Hero'
import { Section, type SectionProps } from './Section'

type Card = { title: string; href: string; text: string; drawing: string }

/** The services. The whole card is the link. */
export const Cards: React.FC<SectionProps & { items: Card[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="cards">
      {items.map((i) => (
        <li key={i.href}>
          <Drawing name={i.drawing} />
          <h3>
            <A href={i.href}>{i.title}</A>
          </h3>
          <p>{joined(i.text)}</p>
        </li>
      ))}
    </ul>
  </Section>
)
