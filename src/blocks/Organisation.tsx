import React from 'react'
import { Section, type SectionProps } from './Section'

type Unit = { name: string; people?: string; units?: Unit[] }

const Units: React.FC<{ units: Unit[] }> = ({ units }) => (
  <ul>
    {units.map((u) => (
      <li key={u.name}>
        <p>
          <strong>{u.name}</strong>
          {u.people && <span>{u.people}</span>}
        </p>
        {u.units && <Units units={u.units} />}
      </li>
    ))}
  </ul>
)

/** The organisation chart as nested lists, so it reads the same on a phone. */
export const Organisation: React.FC<SectionProps & { head: Unit; branches: Unit[] }> = ({ head, branches, ...section }) => (
  <Section {...section}>
    <div className="org">
      <p className="org-head">
        <strong>{head.name}</strong>
        <span>{head.people}</span>
      </p>
      <Units units={branches} />
    </div>
  </Section>
)
