import React from 'react'
import { Buttons, joined, Md } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

type Item = { title: string; text: string; finish: 'steel' | 'zinc' | 'paint' }

/** The three operations side by side under one plate: blasted steel, sprayed metal, paint. */
export const Finishes: React.FC<SectionProps & { items: Item[]; actions?: Action[] }> = ({ items, actions, ...section }) => (
  <Section {...section}>
    <ul className="finishes">
      {items.map((i) => (
        <li className={`finish-${i.finish}`} key={i.title}>
          <h3>{joined(i.title)}</h3>
          <p>
            <Md>{i.text}</Md>
          </p>
        </li>
      ))}
    </ul>
    <Buttons actions={actions} quiet />
  </Section>
)
