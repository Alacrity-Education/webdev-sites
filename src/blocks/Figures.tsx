import React from 'react'
import { Drawing } from '@/components/Hero'
import { Buttons, joined, Md } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

/** A few published figures, with an optional drawing beside them and their source under them. */
export const Figures: React.FC<SectionProps & { items: [string, string][]; drawing?: string; source?: string; actions?: Action[] }> = ({
  items,
  drawing,
  source,
  actions,
  ...section
}) => {
  const body = (
    <div className="stack">
      <dl className="figures">
        {items.map(([value, label]) => (
          <div key={label}>
            <dt>{joined(label)}</dt>
            <dd>{joined(value)}</dd>
          </div>
        ))}
      </dl>
      {source && (
        <p className="source">
          <Md>{source}</Md>
        </p>
      )}
      <Buttons actions={actions} />
    </div>
  )
  return (
    <Section {...section}>
      {drawing ? (
        <div className="split">
          {body}
          <Drawing name={drawing} />
        </div>
      ) : (
        body
      )}
    </Section>
  )
}
