import React from 'react'
import type { Action } from '@/types'
import { Buttons, Paragraphs } from '@/components/Md'
import { PlaceholderBox, type PlaceholderProps } from './Placeholder'
import { Section, type SectionProps } from './Section'

type Props = SectionProps & { text?: string[]; actions?: Action[]; placeholder?: PlaceholderProps }

/** Heading beside the text. */
export const Prose: React.FC<Props> = ({ text, actions, placeholder, ...section }) => (
  <Section {...section}>
    <div className="prose">
      <Paragraphs text={text} />
      {placeholder && <PlaceholderBox {...placeholder} />}
      <Buttons actions={actions} />
    </div>
  </Section>
)
