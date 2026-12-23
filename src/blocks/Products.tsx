import React from 'react'
import { joined, Md } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Item = { name: string; text?: string; image: Media; white?: boolean }

/** Products with their published picture. `white`: the picture has a white background, not the cream of the cut-outs. */
export const Products: React.FC<SectionProps & { items: Item[]; note?: string }> = ({ items, note, ...section }) => (
  <Section {...section}>
    <ul className="products">
      {items.map((i) => (
        <li key={i.name}>
          <div className={i.white ? 'shot shot-white' : 'shot'}>
            <Picture media={i.image} />
          </div>
          <div className="product-text">
            <h3>{joined(i.name)}</h3>
            {i.text && <p>{joined(i.text)}</p>}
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
