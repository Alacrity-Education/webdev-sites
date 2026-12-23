import React from 'react'
import { type Photo, Photos } from '@/components/Photos'
import { Section, type SectionProps } from './Section'

/** Machines with one photo each, named under the photo. */
export const Cards: React.FC<SectionProps & { items: Photo[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <Photos heading={section.title ? 'h3' : 'h2'} photos={items} />
  </Section>
)
