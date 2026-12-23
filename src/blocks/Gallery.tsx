import React from 'react'
import type { Media } from '@/types'
import { joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import { Section, type SectionProps } from './Section'

/** Captioned pictures at their own size: the first ones are large, the last are small. */
export const Gallery: React.FC<SectionProps & { items: { image: Media; caption: string }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="gallery">
      {items.map(({ image, caption }) => (
        <li className={image.width < 500 ? 'small' : undefined} key={image.id}>
          <figure>
            <Picture media={image} />
            <figcaption>{joined(caption)}</figcaption>
          </figure>
        </li>
      ))}
    </ul>
  </Section>
)
