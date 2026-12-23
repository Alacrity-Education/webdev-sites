import React from 'react'
import { Gallery as Photos } from '@/components/Gallery'
import type { Photo } from '@/types'
import { Section, type SectionProps } from './Section'

export const Gallery: React.FC<SectionProps & { photos: Photo[]; kind?: 'docs' }> = ({ photos, kind, ...section }) => (
  <Section {...section}>
    <Photos kind={kind} photos={photos} />
  </Section>
)
