import React from 'react'
import { Buttons, joined, Paragraphs } from '@/components/Md'
import { Captioned } from '@/components/Picture'
import type { Action, Photo } from '@/types'
import { Section, type SectionProps } from './Section'

/** The kinds of installations as branches off one yellow pipe, with a photo beside them. */
export const Branches: React.FC<SectionProps & { items: string[]; photo?: Photo; text?: string[]; actions?: Action[] }> = ({ items, photo, text, actions, ...section }) => (
  <Section {...section}>
    <div className="branches-grid">
      <ul className="branches">
        {items.map((t) => (
          <li key={t}>{joined(t)}</li>
        ))}
      </ul>
      <div className="stack-s">
        {photo && <Captioned photo={photo} />}
        <Paragraphs text={text} />
        <Buttons actions={actions} />
      </div>
    </div>
  </Section>
)
