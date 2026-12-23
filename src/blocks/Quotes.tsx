import React from 'react'
import { Buttons, joined } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

/** Recommendations that the company shows on its own site, with their authors. */
export const Quotes: React.FC<SectionProps & { items: { text: string[]; author: string }[]; actions?: Action[] }> = ({ items, actions, ...section }) => (
  <Section {...section}>
    <div className="quotes">
      {items.map((q) => (
        <figure key={q.author}>
          <blockquote>
            {q.text.map((t) => (
              <p key={t}>{joined(t)}</p>
            ))}
          </blockquote>
          <figcaption>{q.author}</figcaption>
        </figure>
      ))}
    </div>
    <Buttons actions={actions} />
  </Section>
)
