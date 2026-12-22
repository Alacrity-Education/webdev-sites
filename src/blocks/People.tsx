import React from 'react'
import { A, joined, Md } from '@/components/Md'
import { Section, type SectionProps } from './Section'

type Person = { name: string; role: string; text?: string; href: string; link: string }

/** The team on the front pages: name, title as the practice gives it, link to the full text. */
export const People: React.FC<SectionProps & { items: Person[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="people">
      {items.map((p) => (
        <li key={p.name}>
          <h3>{p.name}</h3>
          <p className="role">{joined(p.role)}</p>
          {p.text && (
            <p>
              <Md>{p.text}</Md>
            </p>
          )}
          <p className="people-link">
            <A href={p.href}>{p.link}</A>
          </p>
        </li>
      ))}
    </ul>
  </Section>
)
