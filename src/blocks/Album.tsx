import React from 'react'
import { Gallery } from '@/components/Gallery'
import type { Photo } from '@/types'
import { Section, type SectionProps } from './Section'

/** Photos that open enlarged. `papers` shows upright documents whole. */
export const Album: React.FC<SectionProps & { photos: Photo[]; papers?: boolean }> = ({ photos, papers, ...section }) => (
  <Section {...section}>
    <div className={papers ? 'papers' : undefined}>
      <Gallery photos={photos} />
    </div>
  </Section>
)
