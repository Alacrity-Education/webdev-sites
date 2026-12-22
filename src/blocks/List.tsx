import React from 'react'
import type { Action } from '@/types'
import { Buttons, Md, Paragraphs } from '@/components/Md'
import { Section, type SectionProps } from './Section'

/** Services, equipment, activities: short lines in one or two columns. */
export const List: React.FC<SectionProps & { items: string[]; outro?: string[]; actions?: Action[] }> = ({
  items,
  outro,
  actions,
  ...section
}) => (
  <Section {...section}>
    <ul className={`list${items.length > 4 ? ' list-two' : ''}`}>
      {items.map((i) => (
        <li key={i}>
          <Md>{i}</Md>
        </li>
      ))}
    </ul>
    {outro && (
      <div className="prose">
        <Paragraphs text={outro} />
      </div>
    )}
    <Buttons actions={actions} />
  </Section>
)
