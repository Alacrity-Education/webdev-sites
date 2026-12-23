import React from 'react'
import { Section, type SectionProps } from './Section'
import { Bullets } from './Services'

/** Cleaning tasks grouped by how often they are done. */
export const Schedule: React.FC<SectionProps & { groups: { title: string; list: string[] }[] }> = ({ groups, ...section }) => (
  <Section {...section}>
    <div className="schedule">
      {groups.map((g) => (
        <div key={g.title}>
          <h3>{g.title}</h3>
          <Bullets list={g.list} />
        </div>
      ))}
    </div>
  </Section>
)
