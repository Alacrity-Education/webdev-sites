import React from 'react'
import { Buttons, joined, Paragraphs } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

/** The stages of a job, in order. */
export const Steps: React.FC<SectionProps & { items: { name: string; text: string[] }[]; actions?: Action[] }> = ({ items, actions, ...section }) => (
  <Section {...section} beside>
    <div className="steps-side">
      <ol className="steps">
        {items.map((s) => (
          <li key={s.name}>
            <h3>{joined(s.name)}</h3>
            <Paragraphs text={s.text} />
          </li>
        ))}
      </ol>
      <Buttons actions={actions} />
    </div>
  </Section>
)
