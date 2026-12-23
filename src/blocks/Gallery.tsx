import React from 'react'
import { joined } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

/** The company's own small photographs, never shown larger than they are. */
export const Gallery: React.FC<SectionProps & { photos: { media: Media; caption: string }[] }> = ({ photos, ...section }) => (
  <Section {...section}>
    <ul className="gallery">
      {photos.map((p) => (
        <li key={p.media.id}>
          <figure>
            <Picture media={p.media} />
            <figcaption>{joined(p.caption)}</figcaption>
          </figure>
        </li>
      ))}
    </ul>
  </Section>
)
