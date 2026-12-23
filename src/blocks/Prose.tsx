import React from 'react'
import { Bullets } from './Bullets'
import type { Action } from '@/types'
import { Buttons, Paragraphs } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** Text, then an optional list, then closing text. */
export const Prose: React.FC<SectionProps & { text?: string[]; list?: string[]; after?: string[]; actions?: Action[] }> = ({
  text,
  list,
  after,
  actions,
  ...section
}) => (
  <Section {...section}>
    {(text || list || after) && (
      <div className="prose">
        <Paragraphs text={text} />
        {list && <Bullets items={list} />}
        <Paragraphs text={after} />
      </div>
    )}
    <Buttons actions={actions} />
  </Section>
)
