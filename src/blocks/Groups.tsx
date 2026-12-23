import React from 'react'
import { Buttons, joined, Md } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

type Group = { title: string; id?: string; items: string[]; note?: string }

/** Lists side by side, each under its own heading. */
export const Groups: React.FC<SectionProps & { groups: Group[]; note?: string; actions?: Action[] }> = ({ groups, note, actions, ...section }) => (
  <Section {...section}>
    <div className="groups" data-count={groups.length}>
      {groups.map((g) => (
        <div id={g.id} key={g.title}>
          <h3>{joined(g.title)}</h3>
          <ul>
            {g.items.map((i) => (
              <li key={i}>
                <Md>{i}</Md>
              </li>
            ))}
          </ul>
          {g.note && (
            <p className="muted">
              <Md>{g.note}</Md>
            </p>
          )}
        </div>
      ))}
    </div>
    {note && (
      <p className="note">
        <Md>{note}</Md>
      </p>
    )}
    <Buttons actions={actions} />
  </Section>
)
