import React from 'react'
import { Buttons, Md, joined } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

/** What the company does, one line of the green cable long: each service is a stop on it. */
export const Services: React.FC<SectionProps & { items: { title: string; text: string }[]; actions?: Action[] }> = ({ items, actions, ...section }) => (
  <Section {...section}>
    <ul className="services">
      {items.map((s) => (
        <li key={s.title}>
          <h3>{joined(s.title)}</h3>
          <p>
            <Md>{s.text}</Md>
          </p>
        </li>
      ))}
    </ul>
    <Buttons actions={actions} />
  </Section>
)
