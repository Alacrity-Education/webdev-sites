import React from 'react'
import { Buttons, joined, Md } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

/** Works by name, each with what the company did there. */
export const Works: React.FC<SectionProps & { items: { id: string; title: string; text: string }[]; actions?: Action[] }> = ({ items, actions, ...section }) => (
  <Section {...section}>
    <ul className="works">
      {items.map((i) => (
        <li id={i.id} key={i.id}>
          <h3>{joined(i.title)}</h3>
          <p>
            <Md>{i.text}</Md>
          </p>
        </li>
      ))}
    </ul>
    <Buttons actions={actions} />
  </Section>
)
