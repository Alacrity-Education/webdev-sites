import React from 'react'
import { type Fact, FactList } from '@/components/FactList'
import { Buttons } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

export const Facts: React.FC<SectionProps & { items: Fact[]; actions?: Action[] }> = ({ items, actions, title, id, text, lang }) => (
  <Section id={id} text={text} title={title}>
    <FactList items={items} lang={lang} />
    <Buttons actions={actions} />
  </Section>
)
