import React from 'react'
import type { Action } from '@/types'
import { A, joined, Md } from '@/components/Md'
import { Section, type SectionProps } from './Section'

type Item = { title: string; text: string[]; action: Action }

/** The centre's programmes, side by side. */
export const Cards: React.FC<SectionProps & { items: Item[] }> = ({ items, ...section }) => (
  <Section {...section}>
    <ul className="cards">
      {items.map((i) => (
        <li className="card" key={i.title}>
          <h3>{joined(i.title)}</h3>
          {i.text.map((t) => (
            <p key={t}>
              <Md>{t}</Md>
            </p>
          ))}
          <p className="card-link">
            <A href={i.action.href}>{i.action.label}</A>
          </p>
        </li>
      ))}
    </ul>
  </Section>
)
