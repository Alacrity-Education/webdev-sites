import React from 'react'
import { Buttons } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

/** A heading, its paragraphs and buttons. */
export const Text: React.FC<SectionProps & { actions?: Action[] }> = ({ actions, ...section }) => (
  <Section {...section}>
    <Buttons actions={actions} />
  </Section>
)
