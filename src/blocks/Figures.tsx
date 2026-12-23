import React from 'react'
import { Buttons, joined, Paragraphs } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

/** A few measured values, each with what it measures. */
export const Figures: React.FC<SectionProps & { items: { value: string; label: string }[]; after?: string[]; actions?: Action[] }> = ({ items, after, actions, ...section }) => (
  <Section {...section}>
    <dl className="figures">
      {items.map((f) => (
        <div key={f.label}>
          <dt>{joined(f.label)}</dt>
          <dd>{f.value.replace(/ /g, ' ')}</dd>
        </div>
      ))}
    </dl>
    {after && (
      <div className="prose">
        <Paragraphs text={after} />
      </div>
    )}
    <Buttons actions={actions} />
  </Section>
)
