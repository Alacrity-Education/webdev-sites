import React from 'react'
import { A, joined } from '@/components/Md'
import type { Action } from '@/types'
import { STRINGS } from '@/utilities/strings'
import { Section, type SectionProps } from './Section'

/** Links to files of the company, by year. */
export const Docs: React.FC<SectionProps & { groups: { title: string; links: Action[] }[] }> = ({ groups, ...section }) => (
  <Section {...section}>
    <div className="docs">
      {groups.map((g) => (
        <div key={g.title}>
          <h3>{joined(g.title)}</h3>
          <ul>
            {g.links.map((l) => (
              <li key={l.href}>
                <A href={l.href} note={STRINGS[section.lang].menu.external}>
                  {l.label}
                </A>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </Section>
)
