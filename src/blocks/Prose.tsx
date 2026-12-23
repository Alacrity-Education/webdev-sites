import React from 'react'
import type { Action } from '@/types'
import { Buttons, joined, Paragraphs } from '@/components/Md'
import { PlaceholderBox, type PlaceholderProps } from './Placeholder'
import { Section, type SectionProps } from './Section'
import { Bullets } from './Services'

type Props = SectionProps & { text?: string[]; list?: string[]; steps?: string[]; after?: string[]; actions?: Action[]; placeholder?: PlaceholderProps }

/** Heading beside the text: paragraphs, an optional list, closing text. */
export const Prose: React.FC<Props> = ({ text, list, steps, after, actions, placeholder, ...section }) => (
  <Section {...section}>
    <div className="prose">
      <Paragraphs text={text} />
      {list && <Bullets list={list} />}
      {steps && (
        <ol className="steps">
          {steps.map((s) => (
            <li key={s}>{joined(s)}</li>
          ))}
        </ol>
      )}
      <Paragraphs text={after} />
      {placeholder && <PlaceholderBox {...placeholder} />}
      <Buttons actions={actions} />
    </div>
  </Section>
)
