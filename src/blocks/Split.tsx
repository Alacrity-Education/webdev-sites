import React from 'react'
import { Buttons, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'
import { Section, type SectionProps } from './Section'

/** Text beside a photo. */
export const Split: React.FC<
  SectionProps & { paragraphs?: string[]; image: Media; actions?: Action[]; flip?: boolean }
> = ({ title, paragraphs, image, actions, flip, ...band }) => (
  <Section {...band}>
    <div className={flip ? 'split flip' : 'split'}>
      <Picture media={image} />
      <div className="stack">
        {title && <h2>{title}</h2>}
        <Paragraphs text={paragraphs} />
        <Buttons actions={actions} />
      </div>
    </div>
  </Section>
)
