import React from 'react'
import type { Action } from '@/types'
import { Buttons } from '@/components/Md'
import { Section } from '../Section/Component'

export const BandBlock: React.FC<{ title: string; text: string[]; actions: Action[] }> = ({ title, text, actions }) => (
  <Section title={title} intro={text} tone="mint">
    <Buttons actions={actions} />
  </Section>
)
