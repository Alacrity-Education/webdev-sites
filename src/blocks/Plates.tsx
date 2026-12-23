import React from 'react'
import { Buttons, joined, Md, Paragraphs } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

type Column = { label: string; items?: string[]; text?: string }
type Props = SectionProps & { items: { plate: string; text?: string[]; columns?: Column[] }[]; note?: string; actions?: Action[] }

/** Rows that start with an engraved name plate, like the ones on a control panel: a voltage and the
 *  work done at it, or a type of attestation and what it covers. */
export const Plates: React.FC<Props> = ({ items, note, actions, ...section }) => (
  <Section {...section}>
    <ul className="plates">
      {items.map((p) => (
        <li key={p.plate}>
          <h3 className="plate">{joined(p.plate)}</h3>
          {p.text && (
            <div className="plate-text">
              <Paragraphs text={p.text} />
            </div>
          )}
          {p.columns?.map((c) => (
            <div key={c.label}>
              <h4>{c.label}</h4>
              {c.text && <p>{joined(c.text)}</p>}
              {c.items && (
                <ul>
                  {c.items.map((t) => (
                    <li key={t}>{joined(t)}</li>
                  ))}
                </ul>
              )}
            </div>
          ))}
        </li>
      ))}
    </ul>
    {note && (
      <p className="note">
        <Md>{note}</Md>
      </p>
    )}
    <Buttons actions={actions} />
  </Section>
)
