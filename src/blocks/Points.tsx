import React from 'react'
import { Buttons, joined, Md } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

type Props = SectionProps & { items: string[]; note?: string; actions?: Action[] }

/** Heading on the left, short statements as rows on the right. */
export const Points: React.FC<Props> = ({ items, actions, note, ...section }) => (
  <Section {...section} beside>
    <div className="prose">
      <ul className="points">
        {items.map((t) => (
          <li key={t}>
            <Md>{t}</Md>
          </li>
        ))}
      </ul>
      {note && <p className="note">{joined(note)}</p>}
      <Buttons actions={actions} />
    </div>
  </Section>
)
