import React from 'react'
import { Buttons, joined, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'

/** Text beside one picture; `flip` puts the picture first on wide screens. */
export const Split: React.FC<{ title: string; id?: string; text?: string[]; list?: string[]; image: Media; focus?: string; caption?: string; actions?: Action[]; tone?: 'pale'; flip?: boolean }> = ({
  title,
  id,
  text,
  list,
  image,
  focus,
  caption,
  actions,
  tone,
  flip,
}) => (
  <section className={`band${tone ? ` tone-${tone}` : ''}`} id={id}>
    <div className={`wrap split${flip ? ' flip' : ''}`}>
      <div className="prose">
        <h2>{joined(title)}</h2>
        <Paragraphs list={list} text={text} />
        <Buttons actions={actions} />
      </div>
      <figure>
        <Picture focus={focus} media={image} />
        {caption && <figcaption>{joined(caption)}</figcaption>}
      </figure>
    </div>
  </section>
)
