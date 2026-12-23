import React from 'react'
import { ShopPhones } from '@/components/ShopPhones'
import { Section, type SectionProps } from './Section'

export const Phones: React.FC<SectionProps> = (section) => (
  <Section {...section}>
    <ShopPhones />
  </Section>
)
