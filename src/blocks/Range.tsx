import React from 'react'
import { Gallery } from '@/components/Gallery'
import { A } from '@/components/Md'
import type { Photo } from '@/types'
import { Section, type SectionProps } from './Section'

/** One section of the catalogue: what it is made of, photos, the full album on lignaprod.ro. */
export const Range: React.FC<SectionProps & { photos: Photo[]; album?: string }> = ({ photos, album, ...section }) => (
  <Section {...section}>
    <Gallery photos={photos} />
    {album && (
      <p>
        <A className="more" href={album}>Galeria completă, pe lignaprod.ro</A>
      </p>
    )}
  </Section>
)
