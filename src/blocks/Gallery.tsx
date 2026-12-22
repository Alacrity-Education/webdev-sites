import React from 'react'
import { Photos } from '@/components/Photos'
import { getCompany } from '@/data/site'
import type { Media } from '@/types'
import { Section, type SectionProps } from './Section'

export const Gallery = async ({ images, ...section }: SectionProps & { images: Media[] }) => (
  <Section {...section}>
    <Photos email={(await getCompany()).company.email} images={images} />
  </Section>
)
