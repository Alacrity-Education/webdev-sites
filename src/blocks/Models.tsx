import React from 'react'
import { ModelGrid, type Shape } from '@/components/ModelGrid'
import type { Model } from '@/types'
import { Section, type SectionProps } from './Section'

export const Models: React.FC<SectionProps & { items: Model[]; kind: string; shape: Shape }> = ({ items, kind, shape, ...section }) => (
  <Section {...section}>
    <ModelGrid items={items} kind={kind} shape={shape} />
  </Section>
)
