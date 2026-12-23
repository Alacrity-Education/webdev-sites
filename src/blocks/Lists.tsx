import React from 'react'
import { Buttons, joined, Md } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

type List = { title?: string; items: string[] }

/** Plain lists, side by side when there is room. `columns` lets many lists of different length flow in columns. */
export const Lists: React.FC<SectionProps & { lists: List[]; columns?: boolean; actions?: Action[] }> = ({ lists, columns, actions, ...section }) => (
  <Section {...section} after={<Buttons actions={actions} />}>
    <div className={columns ? 'lists-flow' : `lists lists-${lists.length}`}>
      {lists.map((l) => (
        <div key={l.title ?? l.items[0]}>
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
  </Section>
)
