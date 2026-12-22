import React from 'react'
import { Buttons, Md } from '@/components/Md'
import type { Action } from '@/types'
import { Missing, Section, type SectionProps } from './Section'

type Group = { title: string; items: string[]; action?: Action }

/** Short lists side by side, each with a button to its page. */
export const Groups: React.FC<SectionProps & { groups: Group[] }> = ({ groups, ...section }) => (
  <Section {...section}>
    <div className="list-groups">
      {groups.map((g) => (
        <div className="list-group" key={g.title}>
          <h3>{g.title}</h3>
          <ul className="dots">
            {g.items.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>
          {g.action && <Buttons actions={[g.action]} outlined />}
        </div>
      ))}
    </div>
  </Section>
)

export const Placeholder: React.FC<{ text: string }> = ({ text }) => (
  <Section>
    <Missing>
      <Md>{text}</Md>
    </Missing>
  </Section>
)
