import React from 'react'
import { Buttons, Paragraphs } from '@/components/Md'
import { Captioned } from '@/components/Picture'
import type { Action, Photo } from '@/types'
import { Section, type SectionProps } from './Section'

/** Heading on the left; text on the right, over a photo if there is one. */
export const Prose: React.FC<SectionProps & { text: string[]; photo?: Photo; actions?: Action[] }> = ({ text, photo, actions, ...section }) => (
  <Section {...section} beside>
    <div className="prose">
      <Paragraphs text={text} />
      {photo && (
        <div className="own-size" style={{ maxWidth: photo.image.width }}>
          <Captioned photo={photo} />
        </div>
      )}
      <Buttons actions={actions} />
    </div>
  </Section>
)
