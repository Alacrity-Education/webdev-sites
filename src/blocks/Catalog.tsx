import React from 'react'
import { A, joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Item = { title: string; href: string; text: string; image: Media }

/** The galleries of works, each with one photo. */
export const Catalog: React.FC<SectionProps & { items: Item[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="cards">
      {items.map((i) => (
        <li key={i.href}>
          <A className="card" href={i.href}>
            <Picture media={i.image} />
            {section.title ? <h3>{i.title}</h3> : <h2>{i.title}</h2>}
            <p>{joined(i.text)}</p>
          </A>
        </li>
      ))}
    </ul>
  </Section>
)
