import React from 'react'
import { Buttons, joined, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import { Bullets } from './Bullets'
import type { Action, Media } from '@/types'

/** Text beside one photo. */
export const Split: React.FC<{ title: string; id?: string; text: string[]; list?: string[]; image: Media; caption?: string; actions?: Action[]; tone?: 'pale' }> = ({ title, id, text, list, image, caption, actions, tone }) => (
  <section className={`band${tone ? ` tone-${tone}` : ''}`} id={id}>
    <div className="wrap split">
      <div className="prose">
        <h2>{joined(title)}</h2>
        <Paragraphs text={text} />
        {list && <Bullets items={list} />}
        <Buttons actions={actions} />
      </div>
      <figure>
        <Picture media={image} />
        {caption && <figcaption>{joined(caption)}</figcaption>}
      </figure>
    </div>
  </section>
)
