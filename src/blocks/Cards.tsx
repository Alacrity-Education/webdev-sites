import React from 'react'
import { A, Buttons, joined, Md } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

type Card = { name: string; href: string; text: string; points?: string[] }

/** Linked cards, two or three beside each other. */
export const Cards: React.FC<SectionProps & { items: Card[]; actions?: Action[] }> = ({ items, actions, ...section }) => (
  <Section {...section}>
    <ul className="cards" data-count={items.length}>
      {items.map((c) => (
        <li key={c.name}>
          <h3>
            <A href={c.href}>{joined(c.name)}</A>
          </h3>
          <p>
            <Md>{c.text}</Md>
          </p>
          {c.points && (
            <ul className="dashes">
              {c.points.map((p) => (
                <li key={p}>{joined(p)}</li>
              ))}
            </ul>
          )}
        </li>
      ))}
    </ul>
    <Buttons actions={actions} />
  </Section>
)
