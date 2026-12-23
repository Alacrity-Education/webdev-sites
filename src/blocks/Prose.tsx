import React from 'react'
import { Bullets, Buttons, Paragraphs } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

/** Text, then an optional list, then closing text. */
export const Prose: React.FC<SectionProps & { text?: string[]; list?: string[]; after?: string[]; actions?: Action[] }> = ({ text, list, after, actions, ...section }) => (
  <Section {...section}>
    <div className="prose">
      <Paragraphs lang={section.lang} text={text} />
      <Bullets items={list} lang={section.lang} />
      <Paragraphs lang={section.lang} text={after} />
      <Buttons actions={actions} lang={section.lang} />
    </div>
  </Section>
)
