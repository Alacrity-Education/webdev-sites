import React from 'react'
import { PriceList, type Chapter } from '@/components/PriceList'
import { Section, type SectionProps } from './Section'

export const Prices: React.FC<SectionProps & { chapters: Chapter[] }> = ({ chapters, ...section }) => (
  <Section {...section}>
    <PriceList chapters={chapters} />
  </Section>
)
