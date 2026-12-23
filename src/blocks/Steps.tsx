import React from 'react'
import { Buttons, joined, Md } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

type Props = SectionProps & { items: { name: string; text: string }[]; note?: string; actions?: Action[] }

/** Things that follow one another: ordering, mounting, how the device works. */
export const Steps: React.FC<Props> = ({ items, note, actions, ...section }) => (
  <Section {...section}>
    <ol className={`steps steps-${items.length}`}>
      {items.map((s) => (
        <li key={s.name}>
          <h3>{joined(s.name)}</h3>
          <p>
            <Md>{s.text}</Md>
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
  </Section>
)
