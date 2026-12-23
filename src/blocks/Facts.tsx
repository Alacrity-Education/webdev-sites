import React from 'react'
import { Buttons } from '@/components/Md'
import type { Action } from '@/types'
import { type Fact, FactList } from '@/components/FactList'
import { Section, type SectionProps } from './Section'

export const Facts: React.FC<SectionProps & { items: Fact[]; actions?: Action[] }> = ({ items, actions, ...section }) => (
  <Section {...section}>
    <FactList items={items} />
    <Buttons actions={actions} />
  </Section>
)
