import React from 'react'
import { Photos } from '@/components/Photos'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

export const Gallery: React.FC<SectionProps & { images: Media[] }> = ({ images, ...section }) => (
  <Section {...section}>
    <Photos images={images} />
  </Section>
)
