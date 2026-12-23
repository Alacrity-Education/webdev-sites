import React from 'react'
import { Gallery } from '@/components/Gallery'
import type { Photo } from '@/types'
import { Section, type SectionProps } from './Section'

export const Album: React.FC<SectionProps & { photos: Photo[]; tall?: boolean }> = ({ photos, tall, ...section }) => (
  <Section {...section}>
    <Gallery photos={photos} tall={tall} />
  </Section>
)
