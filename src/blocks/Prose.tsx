import React from 'react'
import type { Action } from '@/types'
import { Buttons, Md, Paragraphs } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** Text, then optional numbered steps or a list, then closing text. */
export const Prose: React.FC<SectionProps & { text?: string[]; steps?: string[]; list?: string[]; after?: string[]; actions?: Action[] }> = ({
  text,
  steps,
  list,
  after,
  actions,
  ...section
}) => (
  <Section {...section}>
    {(text || steps || list || after) && (
      <div className="prose">
        <Paragraphs text={text} />
        {steps && (
          <ol className="steps">
            {steps.map((l) => (
              <li key={l}>
                <Md>{l}</Md>
              </li>
            ))}
          </ol>
        )}
        {list && (
          <ul className="bullets">
            {list.map((l) => (
              <li key={l}>
                <Md>{l}</Md>
              </li>
            ))}
          </ul>
        )}
        <Paragraphs text={after} />
      </div>
    )}
    <Buttons actions={actions} />
  </Section>
)
