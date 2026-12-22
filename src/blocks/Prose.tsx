import React from 'react'
import { Buttons, Md, Paragraphs } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

/** Text, then an optional list, then closing text. */
export const Prose: React.FC<SectionProps & { text?: string[]; list?: string[]; after?: string[]; actions?: Action[] }> = ({ text, list, after, actions, ...section }) => (
  <Section {...section}>
    <div className="prose">
      <Paragraphs lang={section.lang} text={text} />
      {list && (
        <ul className="bullets">
          {list.map((l, i) => (
            <li key={i}>
              <Md lang={section.lang}>{l}</Md>
            </li>
          ))}
        </ul>
      )}
      <Paragraphs lang={section.lang} text={after} />
    </div>
    <Buttons actions={actions} lang={section.lang} />
  </Section>
)
