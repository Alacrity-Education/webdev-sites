import React from 'react'
import { Buttons, joined, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Photo } from '@/types'

type Props = { title: string; id?: string; tone?: 'pale'; text: string[]; photo: Photo; actions?: Action[] }

/** A photo beside a short text. */
export const Split: React.FC<Props> = ({ title, id, tone, text, photo, actions }) => (
  <section className={`band${tone ? ` tone-${tone}` : ''}`} id={id}>
    <div className="wrap split">
      <figure>
        <Picture focus={photo.focus} media={photo.image} />
        {photo.caption && <figcaption>{joined(photo.caption)}</figcaption>}
      </figure>
      <div className="stack-s">
        <h2>{joined(title)}</h2>
        <Paragraphs text={text} />
        <Buttons actions={actions} />
      </div>
    </div>
  </section>
)
