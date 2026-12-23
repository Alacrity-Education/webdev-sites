import React from 'react'
import { Buttons, joined, Md } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

/** Heading on the left, short statements as rows on the right. */
export const Points: React.FC<SectionProps & { items: string[]; actions?: Action[]; note?: string; small?: boolean }> = ({ items, actions, small, note, ...section }) => (
  <Section {...section} beside>
    <div className="points-side">
      <ul className={small ? 'points points-small' : 'points'}>
        {items.map((t) => (
          <li key={t}>{joined(t)}</li>
        ))}
      </ul>
      {note && (
        <p className="note">
          <Md>{note}</Md>
        </p>
      )}
      <Buttons actions={actions} />
    </div>
  </Section>
)
