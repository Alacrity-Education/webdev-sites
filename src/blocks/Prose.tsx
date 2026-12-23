import React from 'react'
import type { Action } from '@/types'
import { Buttons, Md, Paragraphs } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** Text, then an optional list, then closing text. */
export const Prose: React.FC<SectionProps & { text?: string[]; list?: string[]; after?: string[]; actions?: Action[] }> = ({
  text,
  list,
  after,
  actions,
  lang,
  ...section
}) => (
  <Section {...section} lang={lang}>
    {(text || list || after) && (
      <div className="prose">
        <Paragraphs lang={lang} text={text} />
        {list && (
          <ul className="bullets">
            {list.map((l) => (
              <li key={l}>
                <Md lang={lang}>{l}</Md>
              </li>
            ))}
          </ul>
        )}
        <Paragraphs lang={lang} text={after} />
      </div>
    )}
    <Buttons lang={lang} actions={actions} />
  </Section>
)
