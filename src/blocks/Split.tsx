import React from 'react'
import { Buttons, joined, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'
import { Bullets } from './Section'

/** Text, with an optional list, beside one photo. `whole`: a document, shown uncropped at its own size. */
export const Split: React.FC<{ title: string; id?: string; text: string[]; list?: string[]; image: Media; focus?: string; caption?: string; actions?: Action[]; tone?: 'pale'; whole?: boolean }> = ({
  title,
  id,
  text,
  list,
  image,
  focus,
  caption,
  actions,
  tone,
  whole,
}) => (
  <section className={`band${tone ? ` tone-${tone}` : ''}`} id={id}>
    <div className={whole ? 'wrap split split-whole' : 'wrap split'}>
      <div className="prose">
        <h2>{joined(title)}</h2>
        <Paragraphs text={text} />
        <Bullets items={list} />
        <Buttons actions={actions} quiet />
      </div>
      <figure>
        <Picture focus={focus} media={image} />
        {caption && <figcaption>{joined(caption)}</figcaption>}
      </figure>
    </div>
  </section>
)
