import React from 'react'
import { Gallery } from '@/components/Gallery'
import type { Photo } from '@/types'
import { Section, type SectionProps } from './Section'

/** Photos that open enlarged. `crop` shows only a part of a published sheet: the door on it. */
export const Album: React.FC<SectionProps & { photos: Photo[]; crop?: 'door' }> = ({ photos, crop, ...section }) => (
  <Section {...section}>
    <Gallery crop={crop} photos={photos} />
  </Section>
)
