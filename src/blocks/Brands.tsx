import React from 'react'
import { Buttons, joined, Md } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

type Row = { name: string; country?: string; text: string }

/** Suppliers: name, country, what they make. */
export const Brands: React.FC<SectionProps & { items: Row[]; note?: string; actions?: Action[] }> = ({ items, note, actions, ...section }) => (
  <Section {...section}>
    <ul className="brands">
      {items.map((b) => (
        <li key={b.name}>
          <h3>{joined(b.name)}</h3>
          <p className="brand-text">{joined(b.text)}</p>
          {b.country && <p className="brand-country">{b.country}</p>}
        </li>
      ))}
    </ul>
    {note && (
      <p className="note">
        <Md>{note}</Md>
      </p>
    )}
    <Buttons actions={actions} />
  </Section>
)
