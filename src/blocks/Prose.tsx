import React from 'react'
import { Paragraphs } from '@/components/Md'
import { Bullets, Section, type SectionProps } from './Section'

/** Plain text, with an optional list. */
export const Prose: React.FC<SectionProps & { text?: string[]; list?: string[] }> = ({ text, list, ...section }) => (
  <Section {...section}>
    <div className="prose">
      <Paragraphs text={text} />
      <Bullets items={list} />
    </div>
  </Section>
)
