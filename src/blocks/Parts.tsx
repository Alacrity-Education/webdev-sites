import React from 'react'
import { Buttons, joined, Md } from '@/components/Md'
import { Crop } from '@/components/Picture'
import type { Action, Media, Window } from '@/types'
import { Section, type SectionProps } from './Section'

type Part = { window: Window; title: string; text?: string }

/** Construction details or variants of a part, each cut out of one linked picture. */
export const Parts: React.FC<SectionProps & { image: Media; items: Part[]; actions?: Action[] }> = ({ image, items, actions, ...section }) => (
  <Section {...section}>
    <ul className="parts">
      {items.map((p) => (
        <li key={p.title}>
          <Crop alt="" media={image} window={p.window} />
          <h3>{joined(p.title)}</h3>
          {p.text && (
            <p>
              <Md>{p.text}</Md>
            </p>
          )}
        </li>
      ))}
    </ul>
    <Buttons actions={actions} />
  </Section>
)
