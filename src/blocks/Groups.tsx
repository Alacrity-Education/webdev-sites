import React from 'react'
import { A, joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Drawing } from '@/types'
import { Section, type SectionProps } from './Section'

type Group = { title: string; href: string; image: Drawing; count: string; examples: string[] }

/** The product groups: a drawing, a few examples, and the whole list behind the link. */
export const Groups: React.FC<SectionProps & { items: Group[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="cards">
      {items.map((g) => (
        <li key={g.href}>
          <A className="card" href={g.href}>
            <span className="tile">
              <Picture image={g.image} />
            </span>
            <h3>{g.title}</h3>
            <span className="card-count">{g.count}</span>
          </A>
          <ul className="examples">
            {g.examples.map((e) => (
              <li key={e}>{joined(e)}</li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  </Section>
)
