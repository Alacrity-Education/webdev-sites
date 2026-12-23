import React from 'react'
import { Bullets, Buttons, Paragraphs } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

type Props = SectionProps & { text?: string[]; list?: string[]; after?: string[]; actions?: Action[]; columns?: boolean }

/** Text, then an optional list (in columns when it is long), then closing text. */
export const Prose: React.FC<Props> = ({ text, list, after, actions, columns, ...section }) => (
  <Section {...section}>
    <div className={columns ? 'prose prose-wide' : 'prose'}>
      <Paragraphs lang={section.lang} text={text} />
      <Bullets items={list} lang={section.lang} />
      <Paragraphs lang={section.lang} text={after} />
    </div>
    <Buttons actions={actions} lang={section.lang} />
  </Section>
)
