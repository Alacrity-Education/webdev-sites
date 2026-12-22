import React from 'react'
import type { Action } from '@/types'
import { Buttons, joined, Md } from '@/components/Md'
import { Section, type SectionProps } from './Section'

type Group = { title?: string; items: string[] }

/** Bulleted lists, side by side when there are several. */
export const Lists: React.FC<SectionProps & { groups: Group[]; actions?: Action[] }> = ({ groups, actions, ...section }) => (
  <Section {...section}>
    <div className={`lists${groups.length > 1 ? ' lists-many' : ''}`}>
      {groups.map((g) => (
        <div key={g.title ?? g.items[0]}>
          {g.title && <h3>{joined(g.title)}</h3>}
          <ul className="bullets">
            {g.items.map((i) => (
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
