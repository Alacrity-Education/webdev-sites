import React from 'react'
import { Buttons, joined, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'

/** Text beside one photo. */
export const Split: React.FC<{ title: string; id?: string; text: string[]; image: Media; caption?: string; actions?: Action[] }> = ({ title, id, text, image, caption, actions }) => (
  <section className="band" id={id}>
    <div className="wrap split">
      <div className="prose">
        <h2>{joined(title)}</h2>
        <Paragraphs text={text} />
        <Buttons actions={actions} />
      </div>
      <figure>
        <Picture media={image} />
        {caption && <figcaption>{joined(caption)}</figcaption>}
      </figure>
    </div>
  </section>
)
