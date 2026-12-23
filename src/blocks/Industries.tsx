import React from 'react'
import { Section, type SectionProps } from './Section'

/** Where the company has worked, by industry. */
export const Industries: React.FC<SectionProps & { groups: { title: string; items: string[] }[] }> = ({ groups, ...section }) => (
  <Section {...section}>
    <div className="industries">
      {groups.map((g) => (
        <div key={g.title}>
          <h3>{g.title}</h3>
          <ul className="bullets">
            {g.items.map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </Section>
)
