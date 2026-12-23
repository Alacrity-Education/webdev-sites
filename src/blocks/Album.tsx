import React from 'react'
import { Gallery } from '@/components/Gallery'
import type { Photo } from '@/types'
import { Section, type SectionProps } from './Section'

export const Album: React.FC<SectionProps & { photos: Photo[]; shape?: 'wide' | 'square' | 'tall' }> = ({ photos, shape, ...section }) => (
  <Section {...section}>
    <Gallery photos={photos} shape={shape} />
  </Section>
)
