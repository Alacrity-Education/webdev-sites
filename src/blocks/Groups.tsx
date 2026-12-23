import React from 'react'
import { joined } from '@/components/Md'
import { Section, type SectionProps } from './Section'

type Group = { id: string; name: string; items: string[] }

/** The services by kind: the name on the left, what it covers on the right. Each group can be linked to. */
export const Groups: React.FC<SectionProps & { groups: Group[] }> = ({ groups, ...section }) => (
  <Section {...section}>
    <div className="groups">
      {groups.map((g) => (
        <div id={g.id} key={g.id}>
          <h3>{joined(g.name)}</h3>
          <ul>
            {g.items.map((t) => (
              <li key={t}>{joined(t)}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </Section>
)
