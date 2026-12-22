import React from 'react'
import { Buttons, joined, Paragraphs } from '@/components/Md'
import { Picture } from '@/components/Picture'
import type { Action, Media } from '@/types'

/** Text, with an optional list, beside one photo. A very small photo keeps its own size. */
export const Split: React.FC<{ title: string; id?: string; text: string[]; list?: string[]; image: Media; focus?: string; caption?: string; actions?: Action[]; tone?: 'pale' }> = ({
  title,
  id,
  text,
  list,
  image,
  focus,
  caption,
  actions,
  tone,
}) => (
  <section className={`band${tone ? ` tone-${tone}` : ''}`} id={id}>
    <div className={`wrap split${image.width < 300 ? ' split-small' : ''}`}>
      <figure>
        <Picture focus={focus} media={image} />
        {caption && <figcaption>{joined(caption)}</figcaption>}
      </figure>
      <div className="prose">
        <h2>{joined(title)}</h2>
        <Paragraphs text={text} />
        {list && (
          <ul className="bullets">
            {list.map((l) => (
              <li key={l}>{joined(l)}</li>
            ))}
          </ul>
        )}
        <Buttons actions={actions} />
      </div>
    </div>
  </section>
)
