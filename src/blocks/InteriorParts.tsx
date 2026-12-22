import React from 'react'
import { InteriorCutaway } from '@/components/InteriorCutaway'
import { Section, type SectionProps } from './Section'

/** The interior door with one face partly removed, and its five parts. */
export const InteriorParts: React.FC<SectionProps> = (section) => (
  <Section {...section}>
    <InteriorCutaway />
  </Section>
)
