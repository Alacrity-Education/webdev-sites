import React from 'react'
import { Buttons, Md } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

/** Labels and values. A value with several lines (\n) shows one per line. */
export const Facts: React.FC<SectionProps & { items: { label: string; value: string }[]; note?: string; actions?: Action[] }> = ({ items, note, actions, ...section }) => (
  <Section {...section}>
    <dl className="facts">
      {items.map((f) => (
        <div key={f.label}>
          <dt>{f.label}</dt>
          {f.value.split('\n').map((line) => (
            <dd key={line}>
              <Md>{line}</Md>
            </dd>
          ))}
        </div>
      ))}
    </dl>
    {note && (
      <p className="note">
        <Md>{note}</Md>
      </p>
    )}
    <Buttons actions={actions} />
  </Section>
)
