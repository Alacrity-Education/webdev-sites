import React from 'react'
import { joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

/** Photos with a short caption, in the firm's order. */
export const Gallery: React.FC<SectionProps & { images: Media[] }> = ({ images, ...section }) => (
  <Section {...section}>
    <ul className="gallery">
      {images.map((m) => (
        <li key={m.id}>
          <figure>
            <Picture media={m} />
            {m.caption && <figcaption>{joined(m.caption)}</figcaption>}
          </figure>
        </li>
      ))}
    </ul>
  </Section>
)
