import React from 'react'
import { joined } from '@/components/Md'
import { Section, type SectionProps } from './Section'

export const Quote: React.FC<SectionProps & { text: string; by: string }> = ({ text, by, ...section }) => (
  <Section {...section}>
    <blockquote>
      <p>„{joined(text)}”</p>
      <footer>{by}</footer>
    </blockquote>
  </Section>
)
