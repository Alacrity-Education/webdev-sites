import React from 'react'
import { FactList } from '@/components/FactList'
import type { Fact } from '@/types'
import { Section, type SectionProps } from './Section'

export const Facts: React.FC<SectionProps & { items: Fact[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <FactList items={items} />
  </Section>
)
