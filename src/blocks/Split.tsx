import React from 'react'
import type { Action, Media } from '@/types'
import { Buttons, joined, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'

/** Text beside one photo. */
export const Split: React.FC<{ title: string; id?: string; text: string[]; image: Media; caption?: string; actions?: Action[]; tone?: 'pale' }> = ({ title, id, text, image, caption, actions, tone }) => (
  <section className={`band${tone ? ` tone-${tone}` : ''}`} id={id}>
    <div className="wrap split">
      <div className="prose">
        <h2>{joined(title)}</h2>
        <Paragraphs text={text} />
        <Buttons actions={actions} />
      </div>
      <figure>
        <Picture className="split-image" media={image} />
        {caption && <figcaption>{joined(caption)}</figcaption>}
      </figure>
    </div>
  </section>
)
