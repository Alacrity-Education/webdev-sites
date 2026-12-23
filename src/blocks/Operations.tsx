import React from 'react'
import { joined, Md } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** What the cleaning includes, grouped by the place it is done. */
export const Operations: React.FC<SectionProps & { groups: { title: string; items: string[] }[]; note?: string }> = ({ groups, note, ...section }) => (
  <Section {...section}>
    <div className="operations">
      {groups.map((g) => (
        <div key={g.title}>
          <h3>{g.title}</h3>
          <ul>
            {g.items.map((i) => (
              <li key={i}>{joined(i)}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
    {note && (
      <p className="note">
        <Md>{note}</Md>
      </p>
    )}
  </Section>
)
