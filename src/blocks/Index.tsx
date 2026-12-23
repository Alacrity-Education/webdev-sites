import React from 'react'
import { A, Buttons, joined } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

/** A list of short links, for example the chapters of the price list or the terms of the dictionary. */
export const Index: React.FC<SectionProps & { items: Action[]; actions?: Action[] }> = ({ items, actions, ...section }) => (
  <Section {...section}>
    <ul className="index">
      {items.map((i) => (
        <li key={i.href}>
          <A href={i.href}>{joined(i.label)}</A>
        </li>
      ))}
    </ul>
    <Buttons actions={actions} />
  </Section>
)
