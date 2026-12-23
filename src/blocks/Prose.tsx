import React from 'react'
import { Buttons, Paragraphs } from '@/components/Md'
import { Captioned } from '@/components/Picture'
import type { Action, Photo } from '@/types'
import { Section, type SectionProps } from './Section'

export const Prose: React.FC<SectionProps & { text: string[]; actions?: Action[]; photo?: Photo }> = ({ text, actions, photo, ...section }) => (
  <Section {...section} aside={photo && <Captioned photo={photo} />} beside>
    <div className="prose">
      <Paragraphs text={text} />
      <Buttons actions={actions} />
    </div>
  </Section>
)
