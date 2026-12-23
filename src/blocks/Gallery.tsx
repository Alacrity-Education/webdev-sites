import React from 'react'
import { Captioned } from '@/components/Picture'
import type { Photo } from '@/types'
import { Section, type SectionProps } from './Section'

export const Gallery: React.FC<SectionProps & { photos: Photo[] }> = ({ photos, ...section }) => (
  <Section {...section}>
    <div className="gallery">
      {photos.map((p) => (
        <Captioned key={p.image.id} photo={p} />
      ))}
    </div>
  </Section>
)
