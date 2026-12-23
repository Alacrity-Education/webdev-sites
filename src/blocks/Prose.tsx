import React from 'react'
import { Buttons, Paragraphs } from '@/components/Md'
import { Captioned } from '@/components/Picture'
import type { Action, Photo } from '@/types'
import { Section, type SectionProps } from './Section'

export const Prose: React.FC<SectionProps & { text: string[]; photo?: Photo; actions?: Action[] }> = ({ text, photo, actions, ...head }) => (
  <Section {...head} aside={photo && <Captioned photo={photo} />} beside>
    <div className="prose">
      <Paragraphs text={text} />
      <Buttons actions={actions} />
    </div>
  </Section>
)
