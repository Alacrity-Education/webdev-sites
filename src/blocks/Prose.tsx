import React from 'react'
import type { Action } from '@/types'
import { Buttons, Md, Paragraphs } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** Text, then an optional list, then closing text. */
export const Prose: React.FC<SectionProps & { text?: string[]; list?: string[]; after?: string[]; note?: string; actions?: Action[] }> = ({
  text,
  list,
  after,
  note,
  actions,
  ...section
}) => (
  <Section {...section}>
    {(text || list || after) && (
      <div className="prose">
        <Paragraphs text={text} />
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
        {note && (
          <p className="note">
            <Md>{note}</Md>
          </p>
        )}
      </div>
    )}
    <Buttons actions={actions} />
  </Section>
)
