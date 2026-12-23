import React from 'react'
import { joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Item = { image: Media; title: string; text: string }

/** Places on the site of the market. The photos are small, so they stay at their own size. */
export const Gallery: React.FC<SectionProps & { items: Item[]; note?: string }> = ({ items, note, ...section }) => (
  <Section {...section}>
    <ul className="gallery">
      {items.map((i) => (
        <li key={i.title}>
          <Picture media={i.image} />
          <div>
            <h3>{joined(i.title)}</h3>
            <p>{joined(i.text)}</p>
          </div>
        </li>
      ))}
    </ul>
    {note && <p className="note">{joined(note)}</p>}
  </Section>
)
