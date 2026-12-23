import React from 'react'
import { Buttons, joined, Md } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

/** What the company does, as one large sentence, with short texts under it. */
export const Statement: React.FC<SectionProps & { columns: { title: string; text: string }[]; actions?: Action[] }> = ({
  columns,
  actions,
  ...section
}) => (
  <Section {...section}>
    <div className="statement">
      {columns.map((c) => (
        <div key={c.title}>
          <h3>{joined(c.title)}</h3>
          <p>
            <Md>{c.text}</Md>
          </p>
        </div>
      ))}
    </div>
    <Buttons actions={actions} />
  </Section>
)
