import React from 'react'
import { Buttons, Md } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

/** A ruled list, in one column or in up to three across the page. */
export const List: React.FC<SectionProps & { items: string[]; columns?: 1 | 3; actions?: Action[] }> = ({ items, columns = 1, actions, ...section }) => (
  <Section {...section}>
    <ul className={columns === 3 ? 'rules rules-3' : 'rules'}>
      {items.map((i) => (
        <li key={i}>
          <Md>{i}</Md>
        </li>
      ))}
    </ul>
    <Buttons actions={actions} />
  </Section>
)
