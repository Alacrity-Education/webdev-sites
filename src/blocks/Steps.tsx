import React from 'react'
import { Buttons, Md } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

/** Numbered instructions, in the order they are done. */
export const Steps: React.FC<SectionProps & { items: string[]; note?: string; actions?: Action[] }> = ({ items, note, actions, title, id, intro, tone }) => (
  <Section beside id={id} intro={intro} title={title} tone={tone}>
    <div className="stack-s">
      <ol className="numbered">
        {items.map((t) => (
          <li key={t}>
            <p>
              <Md>{t}</Md>
            </p>
          </li>
        ))}
      </ol>
      {note && (
        <p className="note">
          <Md>{note}</Md>
        </p>
      )}
      <Buttons actions={actions} />
    </div>
  </Section>
)
