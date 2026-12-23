import React from 'react'
import { Buttons, Md } from '@/components/Md'
import { RadiusPicker } from '@/components/RadiusPicker'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'

export const Radius: React.FC<SectionProps & { note: string; actions?: Action[] }> = ({ note, actions, ...section }) => (
  <Section {...section}>
    <RadiusPicker />
    <p className="note">
      <Md>{note}</Md>
    </p>
    <Buttons actions={actions} />
  </Section>
)
