import React from 'react'
import { Section, type SectionProps } from './Section'

export type Grade = { name: string; note?: string }

export const GradeList: React.FC<{ items: Grade[] }> = ({ items }) => (
  <ul className="grades">
    {items.map((g) => (
      <li key={g.name}>
        <strong>{g.name}</strong>
        {g.note && <span>{g.note}</span>}
      </li>
    ))}
  </ul>
)

/** Concrete classes, with the former mark beside each. */
export const Grades: React.FC<SectionProps & { items: Grade[] }> = ({ items, title, id, text }) => (
  <Section id={id} text={text} title={title}>
    <GradeList items={items} />
  </Section>
)
