import React from 'react'
import { Buttons, joined, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'

/** Text beside one picture. Small pictures and drawings keep their own size (`natural`). */
export const Split: React.FC<{ title: string; id?: string; text?: string[]; list?: string[]; image: Media; focus?: string; actions?: Action[]; tone?: 'pale'; flip?: boolean; natural?: boolean }> = ({
  title,
  id,
  text,
  list,
  image,
  focus,
  actions,
  tone,
  flip,
  natural,
}) => (
  <section className={`band${tone ? ` tone-${tone}` : ''}`} id={id}>
    <div className={`wrap split${flip ? ' flip' : ''}${natural ? ' natural' : ''}`}>
      <div className="prose">
        <h2>{joined(title)}</h2>
        <Paragraphs list={list} text={text} />
        <Buttons actions={actions} />
      </div>
      <Picture focus={focus} media={image} />
    </div>
  </section>
)
