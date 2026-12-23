import React from 'react'
import { Buttons, joined, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'
import { Bullets } from './Bullets'
import { Section, type SectionProps } from './Section'

type Props = SectionProps & { text?: string[]; list?: string[]; after?: string[]; actions?: Action[]; photo?: Media }

/** Text, an optional list, closing text; a photo beside them if there is one. */
export const Prose: React.FC<Props> = ({ text, list, after, actions, photo, title, ...section }) => (
  <Section {...section} title={photo ? undefined : title}>
    <div className={photo ? 'split' : undefined}>
      <div className="prose">
        {photo && title && <h2>{joined(title)}</h2>}
        <Paragraphs text={text} />
        <Bullets items={list} />
        <Paragraphs text={after} />
        <Buttons actions={actions} />
      </div>
      {photo && <Picture media={photo} />}
    </div>
  </Section>
)
