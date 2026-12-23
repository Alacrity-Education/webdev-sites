import React from 'react'
import { Buttons } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

export const Prose: React.FC<SectionProps & { actions?: Action[] }> = ({ actions, title, id, text }) => (
  <Section id={id} text={text} title={title}>
    <Buttons actions={actions} />
  </Section>
)
