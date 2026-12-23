import React from 'react'
import { Buttons, joined } from '@/components/Md'
import { Panel } from '@/components/Panel'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

/** The two kinds of insulated panel, side by side. */
export const Panels: React.FC<SectionProps & { items: { kind: 'perete' | 'acoperis'; title: string }[]; note?: string; actions?: Action[] }> = ({ items, note, actions, ...section }) => (
  <Section {...section}>
    <ul className="panels">
      {items.map((i) => (
        <li key={i.kind}>
          <Panel kind={i.kind} />
          <h3>{joined(i.title)}</h3>
        </li>
      ))}
    </ul>
    {note && <p className="note">{joined(note)}</p>}
    <Buttons actions={actions} />
  </Section>
)
