import React from 'react'
import { Paragraphs } from '@/components/Md'
import { Placeholder } from './Placeholder'
import { Section, type SectionProps } from './Section'

/** Text, then an optional list and an optional note of what is missing. */
export const Prose: React.FC<SectionProps & { text?: string[]; list?: string[]; missing?: { title: string; text: string } }> = ({ text, list, missing, ...section }) => (
  <Section split={!!section.title} {...section}>
    {(text || list) && (
      <div className="prose">
        <Paragraphs list={list} text={text} />
      </div>
    )}
    {missing && <Placeholder {...missing} />}
  </Section>
)
