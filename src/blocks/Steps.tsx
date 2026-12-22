import React from 'react'
import { Buttons, joined } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

/** The stages of a project, numbered because their order matters. `missing` is a stage the company has not described. */
export const Steps: React.FC<SectionProps & { items: { title: string; text?: string; missing?: boolean }[]; actions?: Action[] }> = ({ items, actions, ...section }) => (
  <Section {...section}>
    <ol className="steps">
      {items.map((s) => (
        <li className={s.missing ? 'missing' : undefined} key={s.title}>
          {section.title ? <h3>{joined(s.title)}</h3> : <h2>{joined(s.title)}</h2>}
          {s.text && <p>{joined(s.text)}</p>}
        </li>
      ))}
    </ol>
    <Buttons actions={actions} />
  </Section>
)
