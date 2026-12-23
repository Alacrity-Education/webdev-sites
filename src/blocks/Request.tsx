import React from 'react'
import { RequestList } from '@/components/RequestList'
import type { Lang } from '@/types'
import { Section, type SectionProps } from './Section'

/** The visitor's own request for a quote, on the contact page. */
export const Request: React.FC<SectionProps> = (section) => (
  <Section {...section}>
    <RequestList lang={section.lang as Lang} />
  </Section>
)
