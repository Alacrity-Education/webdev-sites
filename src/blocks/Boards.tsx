import React from 'react'
import { Layers } from '@/drawings/Layers'
import { Buttons, Paragraphs } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

/** The numbers of layers, each with its section, then text about the flutes. */
export const Boards: React.FC<SectionProps & { layers: number[]; text?: string[]; actions?: Action[] }> = ({ layers, text, actions, ...section }) => (
  <Section {...section}>
    <ul className="layers">
      {layers.map((n) => (
        <li key={n}>
          <Layers count={n} />
          <p>
            <strong>{n}</strong> straturi
          </p>
        </li>
      ))}
    </ul>
    {text && (
      <div className="prose">
        <Paragraphs text={text} />
      </div>
    )}
    {actions && (
      <div className="quiet">
        <Buttons actions={actions} />
      </div>
    )}
  </Section>
)
