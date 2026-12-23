import React from 'react'
import { Buttons, Paragraphs } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

export const Prose: React.FC<SectionProps & { text: string[]; actions?: Action[] }> = ({ text, actions, ...section }) => (
  <Section {...section} beside>
    <div className="prose">
      <Paragraphs text={text} />
      <Buttons actions={actions} />
    </div>
  </Section>
)
