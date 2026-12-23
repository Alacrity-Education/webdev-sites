import React from 'react'
import { RequestList } from '@/components/RequestList'
import { Section, type SectionProps } from './Section'

export const Request: React.FC<SectionProps> = (section) => (
  <Section {...section}>
    <RequestList />
  </Section>
)
