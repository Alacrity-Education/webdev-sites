import React from 'react'
import { Buttons, joined, Md } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

/** The stages of a job, in order. */
export const Steps: React.FC<SectionProps & { items: { title: string; text?: string }[]; actions?: Action[] }> = ({ items, actions, ...section }) => (
  <Section {...section}>
    <ol className="steps">
      {items.map((s) => (
        <li key={s.title}>
          <h3>{joined(s.title)}</h3>
          {s.text && (
            <p>
              <Md>{s.text}</Md>
            </p>
          )}
        </li>
      ))}
    </ol>
    <Buttons actions={actions} />
  </Section>
)
