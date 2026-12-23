import React from 'react'
import { Paragraphs } from '@/components/Md'
import { Section, type SectionProps } from './Section'

export const Text: React.FC<SectionProps & { text: string[] }> = ({ text, ...section }) => (
  <Section {...section}>
    <Paragraphs text={text} />
  </Section>
)
