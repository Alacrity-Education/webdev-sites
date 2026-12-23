import React from 'react'
import { Buttons, joined, Md } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

/** Heading and intro on the left, a list on the right. `wide` puts a long list in two columns below. */
export const Points: React.FC<SectionProps & { items: string[]; wide?: boolean; note?: string; actions?: Action[] }> = ({ items, wide, note, actions, ...section }) => (
  <Section {...section} beside={!wide}>
    <div className="points-side">
      <ul className={wide ? 'points points-wide' : 'points'}>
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
