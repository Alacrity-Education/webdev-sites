import React from 'react'
import { Paragraphs } from '@/components/Md'
import { Section, type SectionProps } from './Section'
import { Bullets } from './Split'

/** Text, then an optional list, then closing text. */
export const Prose: React.FC<SectionProps & { text?: string[]; list?: string[]; after?: string[] }> = ({ text, list, after, ...section }) => (
  <Section {...section}>
    {(text || list || after) && (
      <div className="prose">
        <Paragraphs text={text} />
        <Bullets list={list} />
        <Paragraphs text={after} />
      </div>
    )}
  </Section>
)
