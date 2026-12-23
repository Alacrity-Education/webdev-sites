import React from 'react'
import { type Fact, FactList } from '@/components/FactList'
import { Buttons, Md } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

export const Facts: React.FC<SectionProps & { items: Fact[]; note?: string; actions?: Action[]; beside?: boolean }> = ({
  items,
  note,
  actions,
  ...section
}) => (
  <Section {...section}>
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
