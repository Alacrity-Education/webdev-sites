import React from 'react'
import { Photos } from '@/components/Photos'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

export const Gallery = ({ images, ...section }: SectionProps & { images: Media[] }) => (
  <Section {...section}>
    <Photos images={images} />
  </Section>
)
