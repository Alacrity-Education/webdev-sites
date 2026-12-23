import React from 'react'
import type { Action } from '@/types'
import { Buttons, Paragraphs } from '@/components/Md'
import { PlaceholderBox, type PlaceholderProps } from './Placeholder'
import { Section, type SectionProps } from './Section'
import { Bullets } from './Services'

type Props = SectionProps & { text?: string[]; list?: string[]; after?: string[]; actions?: Action[]; placeholder?: PlaceholderProps }

/** Heading beside the text: paragraphs, an optional list, closing text. */
export const Prose: React.FC<Props> = ({ text, list, after, actions, placeholder, ...section }) => (
  <Section {...section}>
    <div className="prose">
      <Paragraphs text={text} />
      {list && <Bullets list={list} />}
      <Paragraphs text={after} />
      {placeholder && <PlaceholderBox {...placeholder} />}
      <Buttons actions={actions} />
    </div>
  </Section>
)
