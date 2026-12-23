import React from 'react'
import { Gallery } from '@/components/Gallery'
import type { Photo } from '@/types'
import { Section, type SectionProps } from './Section'

export const Album: React.FC<SectionProps & { photos: Photo[]; mosaic?: boolean }> = ({ photos, mosaic, ...section }) => (
  <Section {...section}>
    <Gallery mosaic={mosaic} photos={photos} />
  </Section>
)
