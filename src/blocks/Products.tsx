import React from 'react'
import { Buttons, joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Item = { name: string; text?: string; price?: string; image: Media }

/** Dishes or desserts with a photo and, where one is published, the price. */
export const Products: React.FC<SectionProps & { items: Item[]; note?: string; actions?: Action[] }> = ({ items, note, actions, ...section }) => (
  <Section {...section}>
    <ul className="cards">
      {items.map((i) => (
        <li className="card" key={i.name}>
          <div className="shot">
            <Picture className="tile" media={i.image} />
          </div>
          <h3>{joined(i.name)}</h3>
          {i.text && <p>{joined(i.text)}</p>}
          {i.price && <p className="price">{joined(i.price)}</p>}
        </li>
      ))}
    </ul>
    {note && <p className="note">{joined(note)}</p>}
    <Buttons actions={actions} />
  </Section>
)
