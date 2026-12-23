import React from 'react'
import { Picture } from '@/components/Picture'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

export const Gallery: React.FC<SectionProps & { photos: { photo: Media; caption: string }[] }> = ({ photos, ...section }) => (
  <Section {...section}>
    <ul className="gallery">
      {photos.map((p) => (
        <li key={p.photo.id}>
          <figure>
            <Picture lang={section.lang} media={p.photo} />
            <figcaption>{p.caption}</figcaption>
          </figure>
        </li>
      ))}
    </ul>
  </Section>
)
