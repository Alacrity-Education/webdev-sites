import React from 'react'
import { Buttons } from '@/components/Md'
import type { Action } from '@/types'
import { Section, type SectionProps } from './Section'
import { VideoFrame } from './VideoFrame'

/** The company's own YouTube films. */
export const Videos: React.FC<SectionProps & { items: { id: string; title: string }[]; actions?: Action[] }> = ({ items, actions, ...section }) => (
  <Section {...section}>
    <ul className="videos">
      {items.map((v) => (
        <li key={v.id}>
          <VideoFrame {...v} />
        </li>
      ))}
    </ul>
    <Buttons actions={actions} />
  </Section>
)
