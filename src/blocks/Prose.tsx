import React from 'react'
import type { Action } from '@/types'
import { Buttons, Md, Paragraphs } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** Heading on the left; text, an optional list, closing text and buttons on the right. */
export const Prose: React.FC<SectionProps & { text?: string[]; list?: string[]; after?: string[]; actions?: Action[] }> = ({
  text,
  list,
  after,
  actions,
  ...section
}) => (
  <Section {...section} split>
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
      <Buttons actions={actions} />
    </div>
  </Section>
)
