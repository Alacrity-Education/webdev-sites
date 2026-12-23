import React from 'react'
import { Buttons, Md, Paragraphs } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

/** Short lines under each other in large type, two columns on wide screens: services, clients, materials. */
export const Lines: React.FC<SectionProps & { items: string[]; after?: string[]; actions?: Action[] }> = ({ items, after, actions, ...section }) => (
  <Section {...section}>
    <ul className="lines">
      {items.map((s) => (
        <li key={s}>
          <Md>{s}</Md>
        </li>
      ))}
    </ul>
    {after && (
      <div className="prose">
        <Paragraphs text={after} />
      </div>
    )}
    <Buttons actions={actions} />
  </Section>
)
