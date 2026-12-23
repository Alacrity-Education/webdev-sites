import React from 'react'
import { Buttons, joined, Md } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

type Work = { work: string; place: string }

/** Works carried out: what on the left, where on the right, in groups when they have a title. */
export const Works: React.FC<SectionProps & { groups: { title?: string; items: Work[] }[]; note?: string; actions?: Action[] }> = ({ groups, note, actions, ...section }) => (
  <Section {...section}>
    {groups.map((g) => (
      <div className="works" key={g.title ?? g.items[0]!.work}>
        {g.title && <h3>{joined(g.title)}</h3>}
        <ul>
          {g.items.map((w) => (
            <li key={w.work + w.place}>
              <strong>{joined(w.work)}</strong>
              <span className="sr">, </span>
              <span>{joined(w.place)}</span>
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
  </Section>
)
