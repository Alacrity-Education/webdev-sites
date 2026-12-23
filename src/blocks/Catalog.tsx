import React from 'react'
import { Drawing } from '@/components/Drawing'
import { A, joined } from '@/components/Md'
import { Section, type SectionProps } from './Section'

type Item = { title: string; href: string; text: string; drawing: string; status?: string }

/** The groups of products; each card leads to its part of the products page. */
export const Catalog: React.FC<SectionProps & { items: Item[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="cards">
      {items.map((i) => (
        <li key={i.href}>
          <A className="card" href={i.href}>
            <Drawing name={i.drawing} />
            <h3>{i.title}</h3>
            <p>{joined(i.text)}</p>
            {i.status && <p className="status">{i.status}</p>}
          </A>
        </li>
      ))}
    </ul>
  </Section>
)
