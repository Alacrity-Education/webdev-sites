import React from 'react'
import { joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

/** The company's published photos. They are small files, so they are shown close to their real size. */
export const Gallery: React.FC<SectionProps & { items: { image: Media; caption: string }[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="gallery">
      {items.map((i) => (
        <li key={i.image.id}>
          <figure>
            <div className="shot">
              <Picture media={i.image} />
            </div>
            <figcaption>{joined(i.caption)}</figcaption>
          </figure>
        </li>
      ))}
    </ul>
  </Section>
)
