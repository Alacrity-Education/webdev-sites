import React from 'react'
import { Gallery } from '@/components/Gallery'
import type { Photo } from '@/types'
import { Section, type SectionProps } from './Section'

/** The photos of one work. */
export const Album: React.FC<SectionProps & { photos: Photo[] }> = ({ photos, ...section }) => (
  <Section {...section}>
    <Gallery photos={photos} />
  </Section>
)
