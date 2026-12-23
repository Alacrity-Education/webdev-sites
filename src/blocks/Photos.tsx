import React from 'react'
import { joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

/** Small photographs with captions, close to the size they were published at. */
export const Photos: React.FC<SectionProps & { items: { image: Media; caption: string }[]; wide?: boolean }> = ({ items, wide, ...section }) => (
  <Section {...section}>
    <ul className={wide ? 'photos photos-wide' : 'photos'}>
      {items.map((i) => (
        <li key={i.image.id}>
          <figure>
            <Picture media={i.image} />
            <figcaption>{joined(i.caption)}</figcaption>
          </figure>
        </li>
      ))}
    </ul>
  </Section>
)
