import React from 'react'
import { Buttons, joined, Md } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

type Group = { title?: string; items: string[] }

/** Works in short lists, each under its own heading. */
export const Lists: React.FC<SectionProps & { groups: Group[]; actions?: Action[] }> = ({ groups, actions, ...section }) => (
  <Section {...section}>
    <div className={`lists${groups.length === 1 ? ' lists-one' : ''}`}>
      {groups.map((g) => (
        <div key={g.title ?? 'lista'}>
          {g.title && (section.title ? <h3>{joined(g.title)}</h3> : <h2>{joined(g.title)}</h2>)}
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
