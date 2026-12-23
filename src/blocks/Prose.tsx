import React from 'react'
import { Buttons, Paragraphs } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

/** Plain paragraphs; `missing` marks what the company still has to supply. */
export const Prose: React.FC<SectionProps & { text?: string[]; actions?: Action[]; missing?: string }> = ({ text, actions, missing, ...section }) => (
  <Section {...section}>
    {text && (
      <div className="prose">
        <Paragraphs text={text} />
      </div>
    )}
    {missing && (
      <aside className="placeholder">
        <strong>De completat: {missing}</strong>
      </aside>
    )}
    <Buttons actions={actions} quiet />
  </Section>
)
