import React from 'react'
import { type Fact, FactList } from '@/components/FactList'
import { Section, type SectionProps } from './Section'

export const Facts: React.FC<SectionProps & { items: Fact[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <FactList items={items} />
  </Section>
)
