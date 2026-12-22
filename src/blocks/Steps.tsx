import React from 'react'
import type { Action } from '@/types'
import { Buttons, joined, Md } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** Numbered steps, in the order they are done. */
export const Steps: React.FC<SectionProps & { items: { title: string; text: string }[]; actions?: Action[] }> = ({
  items,
  actions,
  ...section
}) => (
  <Section {...section}>
    <ol className="steps">
      {items.map((i) => (
        <li key={i.title}>
          <h3>{joined(i.title)}</h3>
          <p>
            <Md>{i.text}</Md>
          </p>
        </li>
      ))}
    </ol>
    <Buttons actions={actions} />
  </Section>
)
