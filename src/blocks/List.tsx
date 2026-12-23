import React from 'react'
import { Buttons, Md } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

/** A plain list in one, two or three columns; `numbered` for work that is done in order. */
export const List: React.FC<SectionProps & { items: string[]; numbered?: boolean; actions?: Action[] }> = ({ items, numbered, actions, ...section }) => {
  const Tag = numbered ? 'ol' : 'ul'
  return (
    <Section {...section}>
      <Tag className={numbered ? 'list numbered' : 'list bullets'}>
        {items.map((i) => (
          <li key={i}>
            <Md>{i}</Md>
          </li>
        ))}
      </Tag>
      <Buttons actions={actions} quiet />
    </Section>
  )
}
