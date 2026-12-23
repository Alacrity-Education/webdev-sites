import React from 'react'
import { Buttons, joined, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'
import type { SectionProps } from './Section'

/** Text beside one photo. */
export const Split: React.FC<SectionProps & { text: string[]; image: Media; actions?: Action[] }> = ({ title, id, text, image, actions, tone, locale }) => (
  <section className={`band${tone ? ` tone-${tone}` : ''}`} id={id}>
    <div className="wrap split">
      <Picture locale={locale} media={image} />
      <div className="prose">
        {title && <h2>{joined(title)}</h2>}
        <Paragraphs text={text} />
        <Buttons actions={actions} />
      </div>
    </div>
  </section>
)
