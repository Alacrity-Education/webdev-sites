import React from 'react'
import { Buttons, joined } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

/** What the workshops can take, as large values on the brand colour. */
export const Limits: React.FC<SectionProps & { rows: { label: string; value: string }[]; actions?: Action[] }> = ({ rows, actions, ...section }) => (
  <Section tone="brand" {...section}>
    <dl className="limits">
      {rows.map((r) => (
        <div key={r.label}>
          <dt>{joined(r.label)}</dt>
          <dd>{joined(r.value)}</dd>
        </div>
      ))}
    </dl>
    <Buttons actions={actions} />
  </Section>
)
