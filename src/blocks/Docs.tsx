import React from 'react'
import { A } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

/** Brochures and films, one per line. */
export const Links: React.FC<{ items: Action[] }> = ({ items }) => (
  <ul className="links">
    {items.map((l) => (
      <li key={l.href}>
        <A href={l.href}>{l.label}</A>
      </li>
    ))}
  </ul>
)

/** All documents, in groups. */
export const Docs: React.FC<SectionProps & { groups: { title: string; items: Action[] }[] }> = ({ groups, ...section }) => (
  <Section {...section}>
    <div className="docs">
      {groups.map((g) => (
        <section key={g.title}>
          <h3>{g.title}</h3>
          <Links items={g.items} />
        </section>
      ))}
    </div>
  </Section>
)
