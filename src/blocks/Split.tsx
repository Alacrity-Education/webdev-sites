import React from 'react'
import { Buttons, joined, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'

type Props = { title: string; id?: string; tone?: 'pale'; text: string[]; image: Media; caption: string; actions?: Action[] }

/** Text beside one photo. */
export const Split: React.FC<Props> = ({ title, id, tone, text, image, caption, actions }) => (
  <section className={`band${tone ? ` tone-${tone}` : ''}`} id={id}>
    <div className="wrap split">
      <div className="prose">
        <h2>{joined(title)}</h2>
        <Paragraphs text={text} />
        <Buttons actions={actions} />
      </div>
      <figure style={{ maxWidth: image.width > image.height ? 480 : 256 }}>
        <Picture media={image} />
        <figcaption>{joined(caption)}</figcaption>
      </figure>
    </div>
  </section>
)
