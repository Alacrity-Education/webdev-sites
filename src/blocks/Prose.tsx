import React from 'react'
import { Buttons, joined, Paragraphs } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

export const Prose: React.FC<SectionProps & { text?: string[]; list?: string[]; after?: string[]; actions?: Action[] }> = ({ text, list, after, actions, ...section }) => (
  <Section {...section}>
    <div className="prose">
      <Paragraphs text={text} />
      {list && (
        <ul className="bullets">
          {list.map((l) => (
            <li key={l}>{joined(l)}</li>
          ))}
        </ul>
      )}
      <Paragraphs text={after} />
      <Buttons actions={actions} />
    </div>
  </Section>
)
