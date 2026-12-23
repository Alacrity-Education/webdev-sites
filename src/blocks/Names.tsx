import React from 'react'
import type { Action } from '@/types'
import { Buttons, joined, Md } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** Short entries: a name and one line about it, then an optional note and buttons. */
export const Names: React.FC<SectionProps & { items: { name: string; text?: string }[]; note?: string; actions?: Action[] }> = ({ items, note, actions, ...section }) => (
  <Section {...section}>
    <ul className="names">
      {items.map((i) => (
        <li key={i.name}>
          <strong>{joined(i.name)}</strong>
          {i.text && <span>{joined(i.text)}</span>}
        </li>
      ))}
    </ul>
    {note && (
      <p>
        <Md>{note}</Md>
      </p>
    )}
    <Buttons actions={actions} />
  </Section>
)
