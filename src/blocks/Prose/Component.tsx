import React from 'react'
import type { Action } from '@/types'
import { Buttons, Paragraphs } from '@/components/Md'
import { Section, type SectionProps } from '../Section/Component'

export const ProseBlock: React.FC<SectionProps & { text: string[]; actions?: Action[] }> = ({ text, actions, ...section }) => (
  <Section {...section}>
    <div className="prose">
      <Paragraphs text={text} />
    </div>
    <Buttons actions={actions} />
  </Section>
)
