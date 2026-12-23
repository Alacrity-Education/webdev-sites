import React from 'react'
import { Buttons, joined, Md } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

type List = { title?: string; id?: string; items: string[] }

/** Lists side by side. One list without a title runs in two columns. */
export const Lists: React.FC<SectionProps & { lists: List[]; actions?: Action[] }> = ({ lists, actions, ...section }) => (
  <Section {...section}>
    <div className="lists" data-count={lists.length}>
      {lists.map((l) => (
        <div id={l.id} key={l.title ?? 'list'}>
          {l.title && <h3>{joined(l.title)}</h3>}
          <ul className="bullets">
            {l.items.map((i) => (
              <li key={i}>
                <Md>{i}</Md>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
    <Buttons actions={actions} />
  </Section>
)
