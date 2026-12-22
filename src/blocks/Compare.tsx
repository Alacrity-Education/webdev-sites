import React from 'react'
import { Buttons, joined, Md } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

type Option = { title: string; text: string; rows: { label: string; value: string }[] }

/** Railing systems side by side, with the figures the company publishes; one under the other on phones. */
export const Compare: React.FC<SectionProps & { items: Option[]; note?: string; actions?: Action[] }> = ({ items, note, actions, ...section }) => (
  <Section {...section}>
    <ul className="compare">
      {items.map((o) => (
        <li key={o.title}>
          <h3>{joined(o.title)}</h3>
          <p>{joined(o.text)}</p>
          <dl>
            {o.rows.map((r) => (
              <div key={r.label}>
                <dt>{r.label}</dt>
                <dd><Md>{r.value}</Md></dd>
              </div>
            ))}
          </dl>
        </li>
      ))}
    </ul>
    {note && (
      <p className="note">
        <Md>{note}</Md>
      </p>
    )}
    <Buttons actions={actions} />
  </Section>
)
