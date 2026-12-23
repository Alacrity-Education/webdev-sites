import React from 'react'
import type { Action } from '@/types'
import { Buttons, Md, Paragraphs } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** Text, then an optional list. `side` puts the heading on the left, in line with the rows. */
export const Prose: React.FC<SectionProps & { text?: string[]; list?: string[]; actions?: Action[]; side?: boolean }> = ({ text, list, actions, side, title, ...section }) => {
  const body = (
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
      <Buttons actions={actions} />
    </div>
  )
  return side ? (
    <Section {...section}>
      <div className="side">
        <h2>{title}</h2>
        {body}
      </div>
    </Section>
  ) : (
    <Section title={title} {...section}>
      {body}
    </Section>
  )
}
