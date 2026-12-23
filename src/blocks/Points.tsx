import React from 'react'
import { Buttons, Md } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

/** Heading on the left, one or more lists on the right. */
export const Points: React.FC<SectionProps & { lists: { title?: string; items: string[] }[]; note?: string; actions?: Action[] }> = ({
  lists,
  note,
  actions,
  title,
  id,
  intro,
  tone,
}) => (
  <Section beside id={id} intro={intro} title={title} tone={tone}>
    <div className="stack-s">
      {lists.map((l, i) => (
        <div key={i}>
          {l.title && <h3>{l.title}</h3>}
          <ul className="bullets">
            {l.items.map((t) => (
              <li key={t}>
                <Md>{t}</Md>
              </li>
            ))}
          </ul>
        </div>
      ))}
      {note && (
        <p className="note">
          <Md>{note}</Md>
        </p>
      )}
      <Buttons actions={actions} />
    </div>
  </Section>
)
