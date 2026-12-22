import React from 'react'
import type { Action } from '@/types'
import { Buttons, Md, Paragraphs } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** Text, then an optional list, then closing text. `columns` spreads a long list of short items. */
export const Prose: React.FC<SectionProps & { text?: string[]; list?: string[]; columns?: boolean; after?: string[]; actions?: Action[] }> = ({
  text,
  list,
  columns,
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
      <ul className={columns ? 'bullets columns' : 'bullets'}>
        {list.map((l) => (
          <li key={l}>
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
