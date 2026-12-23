import React from 'react'
import { Paragraphs } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** Text, then an optional list. */
export const Prose: React.FC<SectionProps & { text?: string[]; list?: string[] }> = ({ text, list, ...section }) => (
  <Section {...section}>
    {(text || list) && (
      <div className="prose">
        <Paragraphs lang={section.lang} list={list} text={text} />
      </div>
    )}
  </Section>
)
