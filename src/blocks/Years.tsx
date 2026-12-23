import React from 'react'
import { Buttons, Paragraphs } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

/** The company's history as it tells it: a year, then what happened. `short` puts the years side by side. */
export const Years: React.FC<SectionProps & { items: { year: string; text: string[] }[]; short?: boolean; actions?: Action[] }> = ({ items, short, actions, ...section }) => (
  <Section {...section}>
    <dl className={short ? 'years years-short' : 'years'}>
      {items.map((i) => (
        <div key={i.year}>
          <dt>{i.year}</dt>
          <dd>
            <Paragraphs text={i.text} />
          </dd>
        </div>
      ))}
    </dl>
    <Buttons actions={actions} quiet />
  </Section>
)
