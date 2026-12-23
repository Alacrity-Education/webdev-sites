import React from 'react'
import { Buttons, joined, Md } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

type Item = string | { name: string; items: string[] }
type Props = SectionProps & { items: Item[]; actions?: Action[]; note?: string }

/** Heading on the left, short statements as rows on the right.
 *  A row can hold a list of its own. */
export const Points: React.FC<Props> = ({ items, actions, note, ...section }) => (
  <Section {...section} beside>
    <div className="points-side">
      <ul className="points">
        {items.map((t) =>
          typeof t === 'string' ? (
            <li key={t}><Md>{t}</Md></li>
          ) : (
            <li key={t.name}>
              <h3>{joined(t.name)}</h3>
              <ul>
                {t.items.map((s) => (
                  <li key={s}>{joined(s)}</li>
                ))}
              </ul>
            </li>
          ),
        )}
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
