import React from 'react'
import { Bullets, Buttons, joined, Md } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

type Row = { title: string; text?: string; list?: string[] }

/** One row each: name on the left, details on the right. */
export const Rows: React.FC<SectionProps & { rows: Row[]; actions?: Action[] }> = ({ rows, actions, ...section }) => (
  <Section {...section}>
    <ul className="rows">
      {rows.map((r) => (
        <li key={r.title}>
          <h3>{joined(r.title)}</h3>
          <div>
            {r.text && (
              <p>
                <Md>{r.text}</Md>
              </p>
            )}
            {r.list && <Bullets list={r.list} />}
          </div>
        </li>
      ))}
    </ul>
    <Buttons actions={actions} quiet />
  </Section>
)
