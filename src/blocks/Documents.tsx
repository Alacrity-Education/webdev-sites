import React from 'react'
import { Buttons, Md } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

/** The papers a customer brings, one column per kind of customer. */
export const Documents: React.FC<SectionProps & { columns: { title: string; items: string[] }[]; actions?: Action[] }> = ({
  columns,
  actions,
  ...section
}) => (
  <Section {...section}>
    <div className="documents">
      {columns.map((c) => (
        <div key={c.title}>
          <h3>{c.title}</h3>
          <ul className="bullets">
            {c.items.map((i) => (
              <li key={i}>
                <Md>{i}</Md>
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
    <Buttons actions={actions} />
  </Section>
)
