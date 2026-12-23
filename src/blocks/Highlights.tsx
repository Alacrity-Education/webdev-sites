import React from 'react'
import { A, Buttons, joined } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

type Item = { title: string; place: string; text: string; href: string }

/** A short list of works on the front page: what, where, what was done. Each row leads to the full entry. */
export const Highlights: React.FC<SectionProps & { items: Item[]; actions?: Action[] }> = ({ items, actions, ...section }) => (
  <Section {...section}>
    <ul className="highlights">
      {items.map((i) => (
        <li key={i.title}>
          <A href={i.href}>
            <h3>{joined(i.title)}</h3>
            <span>{joined(i.place)}</span>
            <span className="muted">{joined(i.text)}</span>
          </A>
        </li>
      ))}
    </ul>
    <Buttons actions={actions} />
  </Section>
)
