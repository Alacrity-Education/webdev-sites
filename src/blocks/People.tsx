import React from 'react'
import { Section, type SectionProps } from './Section'

type Person = { name: string; role: string; phone: string; email: string }

export const People: React.FC<SectionProps & { items: Person[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="people">
      {items.map((p) => (
        <li key={p.name}>
          <h3>{p.name}</h3>
          <p>{p.role}</p>
          <p>
            <a href={`tel:+4${p.phone.replaceAll(' ', '')}`}>{p.phone}</a>
          </p>
          <p>
            <a href={`mailto:${p.email}`}>{p.email}</a>
          </p>
        </li>
      ))}
    </ul>
  </Section>
)
