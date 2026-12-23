import React from 'react'
import { Buttons, joined, Md } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

/** One or more plain lists, side by side when there is room. */
export const Lists: React.FC<SectionProps & { lists: { title?: string; items: string[] }[]; note?: string; actions?: Action[] }> = ({ lists, note, actions, ...section }) => (
  <Section {...section}>
    {lists.length > 0 && <div className={`lists lists-${lists.length}`}>
      {lists.map((l) => (
        <div key={l.title ?? l.items[0]}>
          {l.title && <h3>{joined(l.title)}</h3>}
          {l.items.length > 0 && (
            <ul className="bullets">
              {l.items.map((i) => (
                <li key={i}>
                  <Md>{i}</Md>
                </li>
              ))}
            </ul>
          )}
        </div>
      ))}
    </div>}
    {note && (
      <p className="note">
        <Md>{note}</Md>
      </p>
    )}
    <Buttons actions={actions} />
  </Section>
)
