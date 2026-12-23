import React from 'react'
import { A, Buttons, joined } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

type Group = { title: string; href: string; list: string[] }

/** The product groups side by side, in the order of the company's own list. */
export const Groups: React.FC<SectionProps & { groups: Group[]; actions?: Action[] }> = ({ groups, actions, ...section }) => (
  <Section {...section}>
    <div className="groups">
      {groups.map((g) => (
        <div key={g.href}>
          <h3>
            <A href={g.href}>{joined(g.title)}</A>
          </h3>
          <ul className="dots">
            {g.list.map((l) => (
              <li key={l}>{joined(l)}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
    <Buttons actions={actions} quiet />
  </Section>
)
