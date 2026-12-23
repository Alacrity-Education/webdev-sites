import React from 'react'
import { Gallery } from '@/components/Gallery'
import type { Photo } from '@/types'
import { Section, type SectionProps } from './Section'

/** Photos of one kind of work, enlarged on click. */
export const Photos: React.FC<SectionProps & { photos: Photo[] }> = ({ photos, ...section }) => (
  <Section {...section}>
    <Gallery photos={photos} />
  </Section>
)
