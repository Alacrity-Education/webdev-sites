import React from 'react'
import type { Action } from '@/types'
import { Buttons, Md, Paragraphs } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** Text, then an optional list (`wide`: in columns), then closing text. */
export const Prose: React.FC<SectionProps & { text?: string[]; list?: string[]; wide?: boolean; after?: string[]; actions?: Action[] }> = ({
  text,
  list,
  wide,
  after,
  actions,
  ...section
}) => (
  <Section {...section}>
    {text && (
      <div className="prose">
        <Paragraphs text={text} />
      </div>
    )}
    {list && (
      <ul className={wide ? 'bullets wide' : 'bullets'}>
        {list.map((l, i) => (
          <li key={i}>
            <Md>{l}</Md>
          </li>
        ))}
      </ul>
    )}
    {after && (
      <div className="prose">
        <Paragraphs text={after} />
      </div>
    )}
    <Buttons actions={actions} />
  </Section>
)
