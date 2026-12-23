import React from 'react'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

/** Photos in a grid, three on a row on wide screens. */
export const Gallery: React.FC<SectionProps & { images: Media[] }> = ({ images, ...section }) => (
  <Section {...section}>
    <ul className="gallery">
      {images.map((m) => (
        <li key={m.url}>
          <Picture media={m} sizes="(min-width: 60rem) 25rem, (min-width: 40rem) 45vw, 92vw" />
        </li>
      ))}
    </ul>
  </Section>
)
