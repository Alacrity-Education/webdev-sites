import React from 'react'
import { Gallery } from '@/components/Gallery'
import type { Photo } from '@/types'
import { Section, type SectionProps } from './Section'

/** Photos of one service, enlarged on click. Four in a row on wide screens, two on phones: use multiples of four. */
export const Photos: React.FC<SectionProps & { photos: Photo[] }> = ({ photos, ...section }) => (
  <Section {...section}>
    <Gallery photos={photos} />
  </Section>
)
