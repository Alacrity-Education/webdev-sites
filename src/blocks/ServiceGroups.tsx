import React from 'react'
import { A, joined } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

/** Front page: every service, grouped, each leading to its row on the services page. */
export const ServiceGroups: React.FC<SectionProps & { groups: { label: string; links: Action[] }[] }> = ({ groups, ...section }) => (
  <Section {...section}>
    <ul className="groups">
      {groups.map((g) => (
        <li key={g.label}>
          <h3>{joined(g.label)}</h3>
          <ul>
            {g.links.map((l) => (
              <li key={l.href}>
                <A href={l.href}>{joined(l.label)}</A>
              </li>
            ))}
          </ul>
        </li>
      ))}
    </ul>
  </Section>
)
