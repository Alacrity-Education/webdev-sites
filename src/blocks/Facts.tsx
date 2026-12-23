import React from 'react'
import { type Fact, FactList } from '@/components/FactList'
import { Buttons, Paragraphs } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

export const Facts: React.FC<SectionProps & { items: Fact[]; after?: string[]; actions?: Action[] }> = ({ items, after, actions, ...section }) => (
  <Section {...section}>
    <FactList items={items} />
    {after && (
      <div className="prose">
        <Paragraphs text={after} />
      </div>
    )}
    {actions && (
      <div className="quiet">
        <Buttons actions={actions} />
      </div>
    )}
  </Section>
)
