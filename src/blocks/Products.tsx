import React from 'react'
import { joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

type Item = { name: string; text?: string; price?: string; unit?: string; image: Media; zoom?: number }

/** Products with photo, what they are and the published price. An item's `zoom` enlarges a small packshot. */
export const Products: React.FC<SectionProps & { items: Item[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="products">
      {items.map((i) => (
        <li key={i.image.id}>
          <div className="shot">
            <Picture media={i.image} zoom={i.zoom} />
          </div>
          <div className="product-text">
            <h3>{joined(i.name)}</h3>
            {i.text && <p>{joined(i.text)}</p>}
            <p className="price">
              {i.price ? (
                <>
                  <strong>{joined(i.price)}</strong> {i.unit}
                </>
              ) : (
                'Preț nepublicat'
              )}
            </p>
          </div>
        </li>
      ))}
    </ul>
  </Section>
)
