import React from 'react'
import { type Fact, FactList } from '@/components/FactList'
import { Buttons, Md } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

export const Facts: React.FC<SectionProps & { items: Fact[]; note?: string; actions?: Action[] }> = ({ items, note, actions, title, id, intro, tone }) => (
  <Section beside id={id} intro={intro} title={title} tone={tone}>
    <div className="stack-s">
      <FactList items={items} />
      {note && (
        <p className="note">
          <Md>{note}</Md>
        </p>
      )}
      <Buttons actions={actions} />
    </div>
  </Section>
)
