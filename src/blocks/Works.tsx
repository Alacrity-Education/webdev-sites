import React from 'react'
import { Buttons } from '@/components/Md'
import { type Work, WorkCards } from '@/components/WorkCards'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

/** Finished and ongoing buildings, one card each. */
export const Works: React.FC<SectionProps & { works: Work[]; actions?: Action[] }> = ({ works, actions, ...section }) => (
  <Section {...section}>
    <WorkCards level={section.title ? 3 : 2} works={works} />
    <Buttons actions={actions} />
  </Section>
)
