import React from 'react'
import { joined, Md } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Item = { name: string; kind: string; use: string; extra?: string; image: Media }

/** Products with their photo, never shown larger than the published picture. */
export const Products: React.FC<SectionProps & { items: Item[]; note?: string }> = ({ items, note, ...section }) => (
  <Section {...section}>
    <ul className="products">
      {items.map((i) => (
        <li key={i.name}>
          <Picture media={i.image} />
          <div>
            <h3>{i.name}</h3>
            <p className="kind">{i.kind}</p>
            <p>{joined(i.use)}</p>
            {i.extra && <p className="muted">{joined(i.extra)}</p>}
          </div>
        </li>
      ))}
    </ul>
    {note && (
      <p className="note">
        <Md>{note}</Md>
      </p>
    )}
  </Section>
)
