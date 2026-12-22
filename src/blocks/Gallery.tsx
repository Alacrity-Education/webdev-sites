import React from 'react'
import { Captioned } from '@/components/Picture'
import type { Photo } from '@/types'
import { Section, type SectionProps } from './Section'

/** Photos under the company's own captions, each at most as wide as the original. */
export const Gallery: React.FC<SectionProps & { photos: Photo[] }> = ({ photos, ...section }) => (
  <Section {...section}>
    <ul className="gallery">
      {photos.map((p) => (
        <li key={p.image.id}>
          <Captioned photo={p} />
        </li>
      ))}
    </ul>
  </Section>
)
