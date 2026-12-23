import React from 'react'
import { Buttons, joined } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

/** Short lists under their own headings, side by side on wide screens. */
export const Groups: React.FC<SectionProps & { lists: { title: string; items: string[] }[]; actions?: Action[] }> = ({ lists, actions, ...section }) => (
  <Section {...section}>
    <div className={`groups groups-${lists.length}`}>
      {lists.map((l) => (
        <section key={l.title}>
          <h3>{joined(l.title)}</h3>
          <ul>
            {l.items.map((i) => (
              <li key={i}>{joined(i)}</li>
            ))}
          </ul>
        </section>
      ))}
    </div>
    <Buttons actions={actions} />
  </Section>
)
