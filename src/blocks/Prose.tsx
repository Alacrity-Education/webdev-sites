import React from 'react'
import type { Action } from '@/types'
import { Buttons, Paragraphs } from '@/components/Md'
import { Section, type SectionProps } from './Section'

export const Prose: React.FC<SectionProps & { text?: string[]; actions?: Action[] }> = ({ text, actions, ...section }) => (
  <Section {...section}>
    {text && (
      <div className="prose">
        <Paragraphs text={text} />
      </div>
    )}
    <Buttons actions={actions} />
  </Section>
)
