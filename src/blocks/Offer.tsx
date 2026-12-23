import React from 'react'
import { A, Buttons, joined, Md } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

type Group = { title: string; href?: string; list: string[]; more?: Action }

/** What a customer can ask for, in columns with short lists. */
export const Offer: React.FC<SectionProps & { groups: Group[]; actions?: Action[] }> = ({ groups, actions, ...section }) => (
  <Section {...section}>
    <ul className="offer">
      {groups.map((g) => (
        <li key={g.title}>
          <h3>{g.href ? <A href={g.href}>{joined(g.title)}</A> : joined(g.title)}</h3>
          <ul>
            {g.list.map((l) => (
              <li key={l}>
                <Md>{l}</Md>
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
    <Buttons actions={actions} />
  </Section>
)
