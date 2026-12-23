import React from 'react'
import { Buttons, Md } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

/** Label and value, one row each. */
export const Facts: React.FC<SectionProps & { items: { label: string; value: string }[]; note?: string; actions?: Action[] }> = ({ items, note, actions, ...head }) => (
  <Section {...head} beside>
    <div className="stack-s">
      <dl className="facts">
        {items.map((i) => (
          <div key={i.label}>
            <dt>{i.label}</dt>
            <dd>
              <Md>{i.value}</Md>
            </dd>
          </div>
        ))}
      </dl>
      {note && (
        <p className="note">
          <Md>{note}</Md>
        </p>
      )}
      <Buttons actions={actions} />
    </div>
  </Section>
)
