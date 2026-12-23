import React from 'react'
import { Buttons, joined, Paragraphs } from '@/components/Md'
import { Photo } from '@/components/Picture'
import type { Action, Media } from '@/types'
import type { SectionProps } from './Section'

/** A photo beside text. */
export const Split: React.FC<SectionProps & { image: Media; actions?: Action[] }> = ({ title, id, text, image, actions, tone, lang }) => (
  <section className={`band${tone ? ` tone-${tone}` : ''}`} id={id}>
    <div className="wrap split">
      <Photo caption lang={lang} media={image} />
      <div className="prose">
        {title && <h2>{joined(title)}</h2>}
        <Paragraphs text={text} />
        <Buttons actions={actions} />
      </div>
    </div>
  </section>
)
