import React from 'react'
import { Gallery } from '@/components/Gallery'
import { joined, Paragraphs } from '@/components/Md'
import type { Photo } from '@/types'
import { Bullets, Section, type SectionProps } from './Section'

type Item = { id: string; title: string; text?: string[]; list?: string[]; photos: Photo[] }

/** Columns that leave no gap at the end, by number of photos. */
const COLUMNS: Record<number, number> = { 1: 1, 2: 2, 4: 2, 8: 4 }

/** One group of products: an index, then name, description and photos of each. */
export const Catalog: React.FC<SectionProps & { items: Item[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul aria-label={`Cuprins: ${section.title}`} className="index">
      {items.map((s) => (
        <li key={s.id}>
          <a href={`#${s.id}`}>{joined(s.title)}</a>
        </li>
      ))}
    </ul>
    <ul className="rows">
      {items.map((s) => (
        <li id={s.id} key={s.id}>
          <div className="prose">
            <h3>{joined(s.title)}</h3>
            <Paragraphs text={s.text} />
            <Bullets items={s.list} />
          </div>
          <Gallery columns={COLUMNS[s.photos.length] ?? 3} photos={s.photos} />
        </li>
      ))}
    </ul>
  </Section>
)
