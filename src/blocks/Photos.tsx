import React from 'react'
import { Gallery } from '@/components/Gallery'
import type { Photo } from '@/types'
import { Section, type SectionProps } from './Section'

/** Photos of one service, enlarged on click. Five or nine fill the grid: the first takes four places. */
export const Photos: React.FC<SectionProps & { photos: Photo[] }> = ({ photos, ...section }) => (
  <Section {...section}>
    <Gallery photos={photos} />
  </Section>
)
