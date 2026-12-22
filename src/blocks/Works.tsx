import React from 'react'
import { Buttons, joined } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

type Kind = { label: string }

/** Every named work once, with the kinds of work done there: one column for each kind. */
export const Works: React.FC<SectionProps & { kinds: Kind[]; items: { name: string; kinds: string[] }[]; actions?: Action[] }> = ({
  kinds,
  items,
  actions,
  ...section
}) => (
  <Section {...section}>
    <ul className="works">
      {items.map((w) => (
        <li key={w.name}>
          <strong>{joined(w.name)}</strong>
          <ul>
            {kinds.map((k, i) =>
              w.kinds.includes(k.label) ? (
                <li key={k.label} style={{ gridColumn: i + 1 }}>
                  {k.label}
                </li>
              ) : null,
            )}
          </ul>
        </li>
      ))}
    </ul>
    <Buttons actions={actions} />
  </Section>
)
