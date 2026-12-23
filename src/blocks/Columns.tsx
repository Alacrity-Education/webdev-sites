import React from 'react'
import { A, Md } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

/** Two to four short texts side by side, each with a link. */
export const Columns: React.FC<SectionProps & { items: { title: string; text: string; link?: Action }[]; note?: string }> = ({ items, note, ...section }) => (
  <Section {...section}>
    <ul className="columns">
      {items.map((i) => (
        <li key={i.title}>
          <h3>{i.title}</h3>
          <p>
            <Md>{i.text}</Md>
          </p>
          {i.link && <A href={i.link.href}>{i.link.label}</A>}
        </li>
      ))}
    </ul>
    {note && (
      <p className="note">
        <Md>{note}</Md>
      </p>
    )}
  </Section>
)
