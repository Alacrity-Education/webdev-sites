import React from 'react'
import type { Media } from '@/types'
import { Picture } from '@/components/Picture'
import { Section, type SectionProps } from './Section'

/** Photos with a caption. `tall` for the portrait photos of the equipment. */
export const Gallery: React.FC<SectionProps & { items: { image: Media; caption: string; focus?: string }[]; tall?: boolean }> = ({
  items,
  tall,
  ...section
}) => (
  <Section {...section}>
    <ul className={`gallery${tall ? ' gallery-tall' : ''}`}>
      {items.map((i) => (
        <li key={i.image.id}>
          <figure>
            <Picture focus={i.focus} media={i.image} />
            <figcaption>{i.caption}</figcaption>
          </figure>
        </li>
      ))}
    </ul>
  </Section>
)
