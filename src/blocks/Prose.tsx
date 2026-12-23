import React from 'react'
import { Buttons } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

/** Plain paragraphs under a heading. */
export const Prose: React.FC<SectionProps & { actions?: Action[] }> = ({ actions, ...section }) => (
  <Section {...section}>{actions && <Buttons actions={actions} />}</Section>
)
