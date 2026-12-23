import React from 'react'
import { Buttons, joined, Md } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

type List = { title?: string; items: string[] }

/** Plain lists one under the other. They run in columns when there is room. */
export const Lists: React.FC<SectionProps & { lists: List[]; note?: string; actions?: Action[] }> = ({ lists, note, actions, ...section }) => (
  <Section {...section}>
    {lists.map((l) => (
      <div key={l.title ?? l.items[0]}>
        {l.title && <h3>{joined(l.title)}</h3>}
        <ul className="plain plain-columns">
          {l.items.map((i) => (
            <li key={i}>
              <Md>{i}</Md>
            </li>
          ))}
        </ul>
      </div>
    ))}
    {note && (
      <p className="note">
        <Md>{note}</Md>
      </p>
    )}
    <Buttons actions={actions} />
  </Section>
)
