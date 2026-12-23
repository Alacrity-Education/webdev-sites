import React from 'react'
import { Buttons, joined, Md } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

type Operation = { name: string; code: string }

/** The operations of the ISCIR authorisations, in the order a system goes through them. */
export const Operations: React.FC<SectionProps & { items: Operation[]; note?: string; actions?: Action[] }> = ({ items, note, actions, ...section }) => (
  <Section {...section}>
    <ol className="ops">
      {items.map((o) => (
        <li key={o.name}>
          <h3>{joined(o.name)}</h3>
          <p>
            Autorizație nr. <span className="code">{o.code}</span>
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
