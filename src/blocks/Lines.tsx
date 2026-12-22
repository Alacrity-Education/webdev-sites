import React from 'react'
import type { Action } from '@/types'
import { Buttons, joined, Md } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** What the practice does: one large line each, with its detail beside it. */
export const Lines: React.FC<SectionProps & { items: { title: string; text?: string }[]; actions?: Action[] }> = ({
  items,
  actions,
  ...section
}) => (
  <Section {...section}>
    <ul className="lines">
      {items.map((i) => (
        <li key={i.title}>
          <h3>{joined(i.title)}</h3>
          {i.text && (
            <p>
              <Md>{i.text}</Md>
            </p>
          )}
        </li>
      ))}
    </ul>
    <Buttons actions={actions} />
  </Section>
)
