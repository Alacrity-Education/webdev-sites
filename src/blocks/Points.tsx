import React from 'react'
import { Buttons, joined, Md } from '@/components/Md'
import { Captioned } from '@/components/Picture'
import type { Action, Photo } from '@/types'
import { Section, type SectionProps } from './Section'

type Item = string | { name: string; items: string[] }
type Props = SectionProps & { items: Item[]; photo?: Photo; actions?: Action[]; note?: string }

/** Heading on the left, with a photo if there is one; short statements as rows on the right.
 *  A row can hold a list of its own. */
export const Points: React.FC<Props> = ({ items, photo, actions, note, ...section }) => (
  <Section {...section} aside={photo && <Captioned photo={photo} />} beside>
    <div className="points-side">
      <ul className="points">
        {items.map((t) =>
          typeof t === 'string' ? (
            <li key={t}>{joined(t)}</li>
          ) : (
            <li key={t.name}>
              <strong>{joined(t.name)}</strong>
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
