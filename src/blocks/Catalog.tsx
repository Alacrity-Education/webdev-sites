import React from 'react'
import { A, joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Item = { title: string; kind: string; href: string; text: string; image: Media }

/** The company's works, each with its photo; the card leads to the page of the work. */
export const Catalog: React.FC<SectionProps & { items: Item[]; note?: string }> = ({ items, note, ...section }) => (
  <Section {...section}>
    <ul className="cards">
      {items.map((i) => (
        <li key={i.href}>
          <A className="card" href={i.href}>
            <Picture media={i.image} />
            <span className="kind">{i.kind}</span>
            <h2>{i.title}</h2>
            <p>{joined(i.text)}</p>
          </A>
        </li>
      ))}
    </ul>
    {note && <p className="note">{joined(note)}</p>}
  </Section>
)
