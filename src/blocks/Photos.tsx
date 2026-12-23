import React from 'react'
import { Gallery } from '@/components/Gallery'
import type { Photo } from '@/types'
import { Section, type SectionProps } from './Section'

/** Photos, enlarged on click. `models`: equal cards with a name under each. */
export const Photos: React.FC<SectionProps & { photos: Photo[]; models?: boolean }> = ({ photos, models, ...section }) => (
  <Section {...section}>
    <Gallery models={models} photos={photos} />
  </Section>
)
