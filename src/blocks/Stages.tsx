import React from 'react'
import { Buttons } from '@/components/Md'
import { type Phase, Phases } from '@/components/Phases'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

/** One work told in photos, from before to after, in a single row. */
export const Stages: React.FC<SectionProps & { phases: Phase[]; actions?: Action[] }> = ({ phases, actions, ...section }) => (
  <Section {...section}>
    <Phases phases={phases} row />
    <Buttons actions={actions} quiet />
  </Section>
)
