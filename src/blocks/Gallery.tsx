import React from 'react'
import { Photos } from '@/components/Picture'
import type { Photo } from '@/types'
import { Section, type SectionProps } from './Section'

export const Gallery: React.FC<SectionProps & { photos: Photo[] }> = ({ photos, ...section }) => (
  <Section {...section}>
    <Photos photos={photos} />
  </Section>
)
