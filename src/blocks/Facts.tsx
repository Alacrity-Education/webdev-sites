import React from 'react'
import { type Fact, FactList } from '@/components/FactList'
import { Paragraphs } from '@/components/Md'
import { Section, type SectionProps } from './Section'

export const Facts: React.FC<SectionProps & { items: Fact[]; after?: string[] }> = ({ items, after, ...section }) => (
  <Section {...section}>
    <FactList items={items} lang={section.lang} />
    <Paragraphs lang={section.lang} text={after} />
  </Section>
)
