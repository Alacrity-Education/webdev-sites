import React from 'react'
import { Buttons, joined, Md } from '@/components/Md'
import { TankDrawing } from '@/components/TankDrawing'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

type Type = { drawing: 'one' | 'battery' | 'large'; name: string; power: string; text: string[] }

/** The three kinds of LPG installation, by use: tanks, power, what they serve. */
export const InstallationTypes: React.FC<SectionProps & { items: Type[]; note?: string; actions?: Action[] }> = ({ items, note, actions, ...section }) => (
  <Section {...section}>
    <ul className="types">
      {items.map((t) => (
        <li key={t.name}>
          <TankDrawing kind={t.drawing} />
          <h3>{joined(t.name)}</h3>
          <p className="power">{t.power}</p>
          {t.text.map((p) => (
            <p key={p}>
              <Md>{p}</Md>
            </p>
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
