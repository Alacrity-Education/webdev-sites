import React from 'react'
import { Md } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** Several short lists side by side, each under its own heading. */
export const Lists: React.FC<SectionProps & { groups: { title: string; list: string[] }[] }> = ({ groups, ...section }) => (
  <Section {...section}>
    <div className="lists">
      {groups.map((g) => (
        <div key={g.title}>
          <h3>{g.title}</h3>
          <ul className="bullets">
            {g.list.map((l) => (
              <li key={l}>
                <Md>{l}</Md>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </Section>
)
